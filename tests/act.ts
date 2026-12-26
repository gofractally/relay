import {flushSync} from "react-dom";
const turn = () => new Promise<void>(resolve => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
        channel.port1.close();
        channel.port2.close();
        resolve();
    };
    channel.port2.postMessage(null);
});
async function settle() {
    await turn();
    flushSync(() => {});
    await turn();
    flushSync(() => {});
}
export async function act(work: () => unknown) {
    let result: unknown;
    flushSync(() => { result = work(); });
    await result;
    await settle();
}


// The sandbox disallows form navigation. Exercise React's actual submit
// listener with its submitter and require the page to handle that event.
export function click(el: HTMLElement) {
    if (!(el instanceof HTMLButtonElement) || el.type !== "submit" || !el.form || el.disabled)
        return el.click();
    const form = el.form;
    const event = new MouseEvent("click", { bubbles:true, cancelable:true });
    el.addEventListener("click", e=>e.preventDefault(), {once:true});
    el.dispatchEvent(event);
    if (!form.noValidate && !form.checkValidity()) throw Error("Invalid form");
    if (form.dispatchEvent(new SubmitEvent("submit",{submitter:el,bubbles:true,cancelable:true})))
        throw Error("Form submission went unhandled");
}
