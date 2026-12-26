// A small shared runner for the UI suites. Browser tests use the real DOM.
type Work = () => unknown;
type Test = { name: string; run: Work; setup: Work[]; cleanup: Work[] };
const suites = new Map<string, Test[]>();
let assertions = 0;

class Matcher {
    constructor(readonly test: (actual: unknown) => boolean, readonly hint: string) {}
}
function equal(a: any, b: any, strict = false): boolean {
    if (b instanceof Matcher) return b.test(a);
    if (Object.is(a, b)) return true;
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b) || a.length !== b.length) return false;
    if (typeof Node !== "undefined" && (a instanceof Node || b instanceof Node)) return false;
    if (strict && Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
    if (Array.isArray(a) && a.length !== b.length) return false;
    // Match Vitest's non-strict toEqual on absent optional fields.
    const keys = Object.keys(a).filter(k => strict || a[k] !== undefined);
    return keys.length === Object.keys(b).filter(k => strict || b[k] !== undefined).length && keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k], strict));
}
function show(value: unknown) {
    try {
        return (JSON.stringify(value, (_k, v) => typeof v === "bigint" ? v + "n" : v) ?? String(value)).slice(0, 350);
    } catch { return String(value); }
}
function matches(a: any, b: any): boolean {
    if (b instanceof Matcher) return b.test(a);
    if (Object.is(a, b)) return true;
    if (!b || !a || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(b) && (!Array.isArray(a) || a.length !== b.length)) return false;
    return Object.keys(b).every(k => Object.hasOwn(a, k) && matches(a[k], b[k]));
}
function check(value: any, negative = false, context = "") {
    const assert = (ok: boolean, label: string) => {
        assertions++;
        if (negative === ok) throw Error((context ? context + " — " : "") + "Expected " + show(value) + (negative ? " not " : " ") + label);
    };
    const thrown = (e: unknown, message?: string | RegExp) => {
        const error = e instanceof Error ? e.message : String(e);
        assert(message === undefined || (typeof message === "string" ? error.includes(message) : message.test(error)), "to throw " + message);
    };
    return {
        toContainEqual: (expected:unknown) => assert(value.some((v:unknown)=>equal(v,expected)), "to contain " + show(expected)),
        toBeInstanceOf: (ctor: Function) => assert(value instanceof ctor, "to be an instance of " + ctor.name),
        toStrictEqual: (v: unknown) => assert(equal(value, v, true), "to strictly equal " + show(v)),
        toBeLessThanOrEqual: (v: number | bigint) => assert(value <= v, "to be no greater than " + v),
        toHaveBeenCalled: () => assert(value.mock.calls.length > 0, "to have been called"),
        toHaveBeenCalledTimes: (n:number) => assert(value.mock.calls.length === n, "to have been called " + n + " times"),
        rejects: { async toMatchObject(expected:unknown) {
            try { await value; } catch (e) { return assert(matches(e,expected),"to reject with "+show(expected)); }
            assert(false,"to reject");
        }, async toThrow(message?: string | RegExp) {
            try { await value; } catch (e) { return thrown(e,message); }
            assert(false,"to reject");
        } },
        get not(): ReturnType<typeof check> { return check(value, !negative, context); },
        toEqual: (v: unknown) => assert(equal(value, v), "to equal " + show(v)),
        toBe: (v: unknown) => assert(Object.is(value, v), "to be " + show(v)),
        toMatch: (v: string | RegExp) => assert(typeof v === "string" ? value.includes(v) : v.test(value), "to match " + v),
        toMatchObject: (v: unknown) => assert(matches(value,v), "to match " + show(v)),
        toHaveLength: (length: number) => assert(value?.length === length, "to have length " + length),
        toHaveProperty: (path: string, v: unknown) => {
            let at = value;
            for (const key of path.split(".")) {
                if (at == null || !Object.hasOwn(at, key)) return assert(false, "to have " + path);
                at = at[key];
            }
            assert(equal(at,v), "to have " + path + " = " + show(v));
        },
        toBeGreaterThan: (v: number | bigint) => assert(value > v, "to be greater than " + v),
        toBeGreaterThanOrEqual: (v: number | bigint) => assert(value >= v, "to be at least " + v),
        toBeLessThan: (v: number | bigint) => assert(value < v, "to be less than " + v),
        toBeCloseTo: (v: number, digits = 2) => assert(Math.abs(value - v) < .5 * 10 ** -digits, "to be close to " + v),
        toBeNull: () => assert(value === null, "to be null"),
        toBeTruthy: () => assert(Boolean(value), "to be truthy"),
        toBeUndefined: () => assert(value === undefined, "to be undefined"),
        toContain: (v: any) => assert(value.includes(v), "to include " + show(v)),
        toThrow: (message?: string | RegExp) => {
            try { value(); }
            catch (e) { return thrown(e,message); }
            assert(false, "to throw");
        },
    };
}
const expect = Object.assign((value: any, label?: string) => check(value, false, label), {
    any: (kind: StringConstructor | NumberConstructor) =>
        new Matcher(value => typeof value === (kind === String ? "string" : "number") || value instanceof kind, kind.name),
    stringMatching: (pattern: RegExp) => new Matcher(value => typeof value === "string" && pattern.test(value), String(pattern)),
});

export function suite(file: string) {
    const tests: Test[] = [];
    suites.set(file, tests);
    let group = "";
    const setup: Work[] = [];
    const cleanup: Work[] = [];
    const add = (label: string, run: Work) =>
        tests.push({ name: group ? group + " › " + label : label, run, setup: [...setup], cleanup: [...cleanup].reverse() });
    return {
        expect,
        describe(label: string, define: () => void) {
            const count = cleanup.length;
            const starts = setup.length;
            const parent = group;
            group = parent ? parent + " › " + label : label;
            define();
            cleanup.length = count;
            group = parent;
            setup.length = starts;
        },
        beforeEach: (fn: Work) => setup.push(fn),
        afterEach: (fn: Work) => cleanup.push(fn),
        it: Object.assign(add, {
            each: <T extends readonly unknown[]>(cases: readonly T[]) =>
                (label: string, run: (...args: T) => unknown) => {
                    for (const args of cases) add(label.replace("%s", String(args[0])), () => run(...args));
                },
        }),
    };
}

export async function run() {
    const host = globalThis as typeof globalThis & {
        __psideDiscover?: boolean;
        __psideFilter?: [string, string][];
        __psideTests?: unknown;
    };
    const filter = host.__psideFilter;
    const discover = host.__psideDiscover;
    const results = [];
    const errors: string[] = [];
    assertions = 0;
    const start = performance.now();
    for (const [name, tests] of suites) {
        const began = performance.now();
        const before = assertions;
        const checks: {name: string; assertions?: number; error?: string}[] = [];
        for (const test of tests) {
            if (discover) {
                checks.push({name: test.name});
                continue;
            }
            if (filter && !filter.some(([s,c]) => s === name && c === test.name)) continue;
            const count = assertions;
            const failures = [];
            try {
                for (const begin of test.setup) await begin();
                await test.run();
                if (count === assertions) throw Error("No assertions were made");
            } catch (e) { failures.push(String(e)); }
            for (const end of test.cleanup) {
                try { await end(); } catch (e) { failures.push(String(e)); }
            }
            const error = failures.join(" · ");
            if (error) errors.push(name + " › " + test.name + " — " + error);
            checks.push({ name: test.name, assertions: assertions - count, error });
        }
        results.push({
            name, checks, assertions: assertions - before, skipped: tests.length - checks.length,
            passed: discover ? 0 : checks.filter((t) => !t.error).length, total: checks.length, ms: performance.now() - began,
        });
    }
    const total = results.reduce((n, x) => n + x.total, 0);
    const skipped = results.reduce((n, x) => n + x.skipped, 0);
    host.__psideTests = {
        status: errors.length ? "failed" : "passed",
        ms: performance.now() - start, total, skipped, assertions,
        passed: discover ? 0 : total - errors.length,
        failed: errors.length, errors, suites: results,
    };
}
