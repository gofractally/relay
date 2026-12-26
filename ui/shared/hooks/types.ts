import { type UseQueryOptions } from "../../vendor/tanstack--react-query.js";

export type QueryOptions<L, M, N, O extends readonly unknown[]> = Omit<
    UseQueryOptions<L, M, N, O>,
    "queryKey" | "queryFn"
>;
