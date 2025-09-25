import MyTable from "./components/MyTable/MyTable.tsx";
import {currencyTableColumns} from "./constants/currencyTable.constants.ts";
import {useFetchCurrencyData} from "./hooks/useFetchCurrencyData.ts";

function App() {
  const { currencyData } = useFetchCurrencyData();

  return (
    <>
      <MyTable columns={currencyTableColumns} dataSource={currencyData} />
    </>
  )
}

export default App
