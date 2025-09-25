import './MyTable.module.css';
import React, {useCallback, useMemo, useState} from "react";
import type {FilterConfig, MyTableProps, SortConfig, SortDirection} from "./types";
import {arrowDown, arrowUp, doubleArrows} from "./constants/arrows.constant.ts";

function MyTable<T extends {id: string}>(props: MyTableProps<T>) {
    const { dataSource, columns } = props;
    const [commonFilter, setCommonFilter] = useState<string>('');
    const [filters, setFilters] = useState<Array<FilterConfig<T>>>([]);
    const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(null);

    const getSortingIcon = useCallback((key: keyof T) => {
        if(!sortConfig || sortConfig.key !== key) return doubleArrows;

        return sortConfig.direction === 'ASC' ? arrowUp : arrowDown;
    }, [sortConfig])

    const handleSort = useCallback((key: keyof T) => {
        let direction: SortDirection = 'ASC';

        if(sortConfig && sortConfig.key === key) {
            direction = sortConfig.direction === 'ASC' ? 'DESC' : 'ASC';
        }

        setSortConfig({
            key,
            direction,
        })
    }, [sortConfig]);

    const handleFilter = useCallback((key: keyof T, value: string) => {
        const updatedFilters = filters.filter(config => config.key !== key);
        const filterConfig: FilterConfig<T> = {
            key,
            filterValue: value
        }

        updatedFilters.push(filterConfig);

        setFilters(updatedFilters);
    }, [filters]);

    const sortedAndFilteredData: Array<T> = useMemo(() => {
        let processedData = [...dataSource];

        if(commonFilter) {
            processedData = processedData.filter(dataRow => {
                const values = Object.values(dataRow);

                return values.some(value => String(value).toLowerCase().includes(commonFilter.toLowerCase()));
            })
        }

        if (filters.length) {
            filters.forEach(config => {
                if(config.filterValue) {
                   processedData = processedData.filter(dataRow => {
                        const rowValue = String(dataRow[config.key]).toLowerCase();
                        const filterValue = config.filterValue.toLowerCase();

                        return rowValue.includes(filterValue)
                    })
                }
            })
        }

        if (sortConfig) {
            processedData.sort((a, b) => {
                const aValue = String(a[sortConfig.key]);
                const bValue = String(b[sortConfig.key]);

                return sortConfig.direction === 'ASC'
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            })
        }

        return processedData;
    }, [commonFilter, dataSource, filters, sortConfig])

    const onCommonFilterChange = useCallback<React.ChangeEventHandler<HTMLInputElement>>(event => {
        const value = event.target.value;

        setCommonFilter(value);
    }, [])

    return (
        <>
            <input placeholder="Common Search..." onChange={onCommonFilterChange} />
            <table>
                <thead>
                    <tr>
                        {columns.map(column => (
                            <th key={column.key as string}>
                                {column.title}
                                {column.sortable && (
                                    <button onClick={() => handleSort(column.key)}>
                                        {getSortingIcon(column.key)}
                                    </button>
                                )}
                                {column.filterable && (
                                    <input
                                        key={column.key as string}
                                        placeholder="Search..."
                                        onChange={(e) => handleFilter(column.key, e.target.value) }
                                    />
                                )}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {sortedAndFilteredData.map(dataRow => (
                        <tr key={dataRow.id}>
                            {columns.map(column => (
                                <td>
                                    {String(dataRow[column.key])}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default MyTable;