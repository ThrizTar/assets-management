"use client";

import { useState } from "react";
import AdjustableTablePort from "./AdjustableTablePort";
import CurrentTablePort from "./CurrentTablePort";
import { AdjustedValue, Stock } from "@/types/stock";
import { v4 as uuidv4 } from 'uuid';
import { useSaveStock } from "@/hooks/useStocks";

export default function MainTablePort() {
  const [stocks, setStocks] = useState<Stock[]>([
    {
      id: uuidv4(),
      symbol: "",
      amount: 0,
      orderNo: 1,
      exPercentage: 0,
    },
  ]);
  const [adjustValue, setAdjustValue] = useState<AdjustedValue[]>([
    {
      id: stocks[0].id,
      percentage: 0,
      amount: "",
      difference: "",
    },
  ]);

  const [totalCurrentMoney, setTotalCurrentMoney] = useState<number>(0);
  const [totalAdjustMoney, setTotalAdjustMoney] = useState<number>(0);

  const addStock = () => {
    const fieldId = uuidv4();
    setStocks((prev) => [...prev, { id: fieldId, symbol: "", amount: 0, orderNo: stocks.length + 1, exPercentage: 0 }]);
    setAdjustValue((prev) => [
      ...prev,
      { id: fieldId, percentage: 0, amount: "", difference: "" },
    ]);
  };

  const clearStock = (id: string) => {
    setStocks((prev) =>
      prev.map((stock) =>
        stock.id === id
          ? { ...stock, symbol: "", amount: 0 }
          : stock
      )
    );

    setAdjustValue((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, percentage: 0, amount: "", difference: "" }
          : item
      )
    );
  };

  const handleCalculateTotalDifference = () => {
    if (totalCurrentMoney >= 0 && totalAdjustMoney >= 0)
      return Math.abs(totalCurrentMoney - totalAdjustMoney);
    return 0;
  };

  const { mutate: save, isPending } = useSaveStock();
  const handleSaveStock = () => {
    save(stocks)
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      <CurrentTablePort
        stocks={stocks}
        setStocks={setStocks}
        addStock={addStock}
        clearStock={clearStock}
        setTotalCurrentMoney={setTotalCurrentMoney}
        handleSaveStock={handleSaveStock}
      />
      <AdjustableTablePort
        stocks={stocks}
        adjustValue={adjustValue}
        totalAdjustMoney={totalAdjustMoney}
        totalCurrentMoney={totalCurrentMoney}
        setAdjustValue={setAdjustValue}
        setStocks={setStocks}
        setTotalAdjustMoney={setTotalAdjustMoney}
        totalDifference={handleCalculateTotalDifference()}
      />
    </div>
  );
}
