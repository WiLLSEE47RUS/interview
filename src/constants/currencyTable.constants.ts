import type {CryptoCurrencyData} from "../models/cryptoCurrency.ts";
import type {Column} from "../components/MyTable/types";

export const currencyTableColumns: Array<Column<CryptoCurrencyData>> = [
    {
        key: "id",
        title: 'ID',
        sortable: true,
        filterable: true,
    },
    {
        key: "symbol",
        title: 'Symbol',
        sortable: true,
        filterable: true,
    },
    {
        key: "name",
        title: 'Name',
        sortable: true,
        filterable: true,
    },
    {
        key: "nameid",
        title: 'Name ID',
        sortable: true,
        filterable: true,
    },
    {
        key: "rank",
        title: 'Rank',
        sortable: true,
        filterable: true,
    },
    {
        key: "price_usd",
        title: 'Price $USD',
        sortable: true,
        filterable: true,
    },
    {
        key: "price_btc",
        title: 'Price BTC',
        sortable: true,
        filterable: true,
    },
    {
        key: "percent_change_24h",
        title: '% Change in 24h',
        sortable: true,
        filterable: true,
    },
    {
        key: "percent_change_1h",
        title: '% Change in 1h',
        sortable: false,
        filterable: false,
    },
    {
        key: "percent_change_7d",
        title: 'Percent Change in 7d',
        sortable: true,
        filterable: true,
    },
    {
        key: "market_cap_usd",
        title: 'Market Cap $USD',
        sortable: true,
        filterable: true,
    },
    {
        key: "volume24",
        title: 'Volume 24',
        sortable: true,
        filterable: true,
    },
    {
        key: "volume24a",
        title: 'Volume 24a',
        sortable: true,
        filterable: true,
    },
    {
        key: "csupply",
        title: 'CSupply',
        sortable: true,
        filterable: true,
    },
    {
        key: "msupply",
        title: 'MSupply',
        sortable: true,
        filterable: true,
    },
    {
        key: "tsupply",
        title: 'TSupply',
        sortable: true,
        filterable: true,
    },
];