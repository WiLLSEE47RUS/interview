import type {Column} from "./column.types.ts";

export interface MyTableProps<T> {
    columns: Array<Column<T>>;
    dataSource: Array<T>;
}
