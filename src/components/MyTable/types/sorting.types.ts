export type SortDirection = 'ASC' | 'DESC';

export interface SortConfig<T> {
    key: keyof T;
    direction: SortDirection;
}
