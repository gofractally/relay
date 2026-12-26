// In-memory history, storage and time for the sandbox. No account, keys, downloads or new windows.
import {createElement} from "react";
function storage() {
    const map = new Map<string,string>();
    return {
        getItem: (key:string) => map.get(key) ?? null,
        setItem: (key:string,value:string) => map.set(key,value),
        removeItem: (key:string) => map.delete(key),
        get length() {return map.size;},
        clear: () => map.clear(),
    };
}
const url = new URL("https://relay.chain-a.example/");
export function visit(path:string) { url.href = new URL(path,url).href; }
function move(_data:unknown,_title:string, path:string) { visit(path); }
export const tab = {
    location: url,
    history: { replaceState:move, pushState:move },
    sessionStorage:storage(), localStorage:storage(),
    addEventListener: globalThis.addEventListener.bind(globalThis),
    removeEventListener: globalThis.removeEventListener.bind(globalThis),
    setTimeout:globalThis.setTimeout.bind(globalThis),
    setInterval:globalThis.setInterval.bind(globalThis),
    clearInterval:globalThis.clearInterval.bind(globalThis),
    HTMLInputElement: globalThis.HTMLInputElement,
    get top() {return this;},
    open: () => null,
};
let time:number | undefined;
export const clock = class extends Date { static now() {return time ?? globalThis.Date.now();} };
export function useTime(value?:number) {time=value;}
export const AccountMenu = () => createElement("i", {"data-testid":"account-menu"});
export const useConnectAccount = () => ({mutate:()=>{}});
