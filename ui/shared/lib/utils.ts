import { type ClassValue, clsx } from "../../vendor/clsx.js";
import { twMerge } from "../../vendor/tailwind-merge.js";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
