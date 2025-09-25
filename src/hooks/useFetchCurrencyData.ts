import type {CryptoCurrencyData, CryptoCurrencyDTO} from "../models/cryptoCurrency.ts";
import {useEffect, useState} from "react";

const URL = 'https://api.coinlore.net/api/tickers/';

export const useFetchCurrencyData = () => {
    const [currencyData, setCurrencyData] = useState<Array<CryptoCurrencyData>>([]);
    const [isLoading, setIsLoading] = useState(false);

    const loadCurrencyData = async () => {
        try {
            setIsLoading(true)
            fetch(URL)
                .then(res => res.json())
                .then((data: CryptoCurrencyDTO) => setCurrencyData(data.data))
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        void loadCurrencyData();
    }, []);

    return {isLoading, currencyData}
}