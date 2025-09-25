export interface FilterConfig<T> {
    key: keyof T;
    filterValue: string;
}
