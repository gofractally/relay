type ClassValue = ClassArray | ClassDictionary | string | number | bigint | null | boolean | undefined;
type ClassDictionary = Record<string, any>;
type ClassArray = ClassValue[];

declare function clsx(...inputs: ClassValue[]): string;

export { clsx };
export type { ClassValue };
