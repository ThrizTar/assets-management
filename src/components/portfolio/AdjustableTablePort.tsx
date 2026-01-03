"use client";

import { AdjustedValue, Stock } from "@/types/stock";
import { SetStateAction, useEffect, useState } from "react";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 2,
});

export default function AdjustableTablePort({
  stocks,
  adjustValue,
  totalAdjustMoney,
  totalDifference,
  totalCurrentMoney,
  setAdjustValue,
  setStocks,
  setTotalAdjustMoney,
}: {
  stocks: Stock[];
  adjustValue: AdjustedValue[];
  totalAdjustMoney: number;
  totalDifference: number;
  totalCurrentMoney: number;
  setAdjustValue: (adjustValue: SetStateAction<AdjustedValue[]>) => void;
  setStocks: (stocks: SetStateAction<Stock[]>) => void;
  setTotalAdjustMoney: (totalAdjustMoney: number) => void;
}) {
  const total = adjustValue.reduce((sum, r) => {
    if (r.amount != "") {
      const n = parseFloat(r.amount);
      return sum + (Number.isFinite(n) ? n : 0);
    } else {
      return sum;
    }
  }, 0);

  const totalDiff = adjustValue.reduce((sum, r) => {
    if (r.difference != "") {
      const n = parseFloat(r.difference);
      return sum + (Number.isFinite(n) ? n : 0);
    } else {
      return sum;
    }
  }, 0);

  const totalPercentage = adjustValue.reduce((sum, item) => {
    return sum + item.percentage;
  }, 0);

  const updateRow = (id: string, patch: Partial<AdjustedValue>) => {
    setAdjustValue((prev) =>
      prev.map((item) => (item.id == id ? { ...item, ...patch } : item))
    );
  };

  const updateStockRow = (id: string, patch: Partial<Stock>) => {
    setStocks((prev) => prev.map((stock) => (stock.id == id ? { ...stock, ...patch } : stock)))
  }

  const handleCalculateAmount = (percentage: number, itemIndex: number) => {
    return ((percentage / 100) * totalCurrentMoney).toFixed(2);
  };

  const handleCalculateDifference = (percentage: number, itemIndex: number) => {
    const differences =
      ((percentage / 100) * totalCurrentMoney) -
      stocks[itemIndex].amount
      ;
    return differences < 0 ? '0.00' : differences.toFixed(2);
  };

  return (
    <div className="max-w-3xl rounded-xl border bg-background p-4 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50 text-left text-sm text-background">
              <th className="p-3 w-1/3 text-left">สัดส่วนเป้าหมาย (%)</th>
              <th className="p-3 w-1/3">มูลค่าสินทรัพย์เป้าหมาย (THB)</th>
              <th className="p-3 w-1/3 text-right">ส่วนต่าง (THB)</th>
            </tr>
          </thead>
          <tbody>
            {adjustValue.map((item, index) => {
              return (
                <tr key={item.id} className={`border-b last:border-0`}>
                  <td className="p-3 align-middle">
                    <input
                      value={item.percentage}
                      onChange={(e) => {
                        updateRow(item.id, {
                          percentage: parseFloat(e.target.value),
                          amount: handleCalculateAmount(
                            parseFloat(e.target.value),
                            index
                          ),
                          difference: handleCalculateDifference(parseFloat(e.target.value), index),
                        })
                        updateStockRow(item.id, {
                          exPercentage: parseFloat(e.target.value)
                        })
                      }
                      }
                      placeholder="เช่น 30"
                      className="w-full rounded-md border px-3 py-2 outline-none focus:ring text-center"
                    />
                  </td>
                  <td className="p-3 align-middle">
                    <input
                      inputMode="decimal"
                      value={item.amount}
                      disabled
                      placeholder="Auto calculated"
                      className="w-full rounded-md px-3 py-2 text-right outline-none focus:ring"
                    />
                  </td>
                  <td className="p-3 align-middle">
                    <input
                      inputMode="decimal"
                      value={item.difference}
                      disabled
                      placeholder="Auto calculated"
                      className={`w-full rounded-md px-3 py-2 text-right ${parseFloat(item.difference) > 0 ? "text-green-100" : "text-red-100"}  outline-none focus:ring`}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t bg-gray-50 font-medium text-background">
              <td className="p-3">
                <div className="grid grid-cols-2">
                  <span>รวม</span>{" "}
                  <span className="text-right">{totalPercentage}%</span>
                </div>
              </td>
              <td className="p-3 text-right tabular-nums">
                {currency.format(total)}
              </td>
              <td className="p-3 text-right tabular-nums">
                {currency.format(totalDiff)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
