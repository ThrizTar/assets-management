"use client";

import { Stock } from "@/types/stock";
import { SetStateAction, useEffect } from "react";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 2,
});

export default function CurrentTablePort({
  stocks,
  setStocks,
  addStock,
  clearStock,
  setTotalCurrentMoney,
  handleSaveStock,
}: {
  stocks: Stock[];
  setStocks: (stocks: SetStateAction<Stock[]>) => void;
  addStock: () => void;
  clearStock: (id: string) => void;
  setTotalCurrentMoney: (totalMoney: number) => void;
  handleSaveStock: () => void;
}) {
  const total = stocks.reduce((sum, r) => {
    return sum + (Number.isFinite(r.amount) ? r.amount : 0);
  }, 0);

  const updateRow = (id: string, patch: Partial<Stock>) => {
    setStocks((prev: Stock[]) =>
      prev.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  };

  useEffect(() => {
    if (total > 0) {
      setTotalCurrentMoney(total);
    }
  }, [total]);

  return (
    <div className="max-w-3xl rounded-xl border bg-background p-4 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50 text-left text-sm text-background">
              <th className="p-3">หุ้น (Symbol)</th>
              <th className="p-3">มูลค่าสินทรัพย์ (THB)</th>
              <th className="p-3 text-right">สัดส่วนปัจจุบัน (%)</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock, index) => {
              const amount = stock.amount;
              const percent = total > 0 ? (amount / total) * 100 : 0;

              return (
                <tr key={stock.id} className="border-b last:border-0">
                  <td className="p-3 align-middle">
                    <input
                      value={stock.symbol}
                      onChange={(e) =>
                        updateRow(stock.id, {
                          symbol: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="เช่น AAPL, AMZN, PTTEP"
                      className="w-full rounded-md border px-3 py-2 outline-none focus:ring"
                    />
                  </td>
                  <td className="p-3 align-middle">
                    <input
                      inputMode="decimal"
                      value={stock.amount}
                      onChange={(e) => {
                        let val = e.target.value.replace(/[^0-9.]/g, "");

                        const parts = val.split(".");
                        if (parts.length > 2) {
                          val = parts[0] + "." + parts.slice(1).join("");
                        }

                        updateRow(stock.id, {
                          amount: parseFloat(val),
                        });
                      }}
                      placeholder="เช่น 15000"
                      className="w-full rounded-md border px-3 py-2 text-right outline-none focus:ring"
                    />
                  </td>
                  <td className="p-3 align-middle text-right tabular-nums">
                    <div className="flex justify-between">
                      <span>
                        {!Number.isNaN(percent.toFixed(2))
                          ? percent.toFixed(2)
                          : "0.00"}
                        %
                      </span>
                      <button
                        className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50"
                        onClick={() => clearStock(stock.id)}
                        title="ลบแถว"
                      >
                        ลบ
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t bg-gray-50 font-medium text-background">
              <td className="p-3">รวม</td>
              <td className="p-3 text-right tabular-nums">
                {currency.format(total)}
              </td>
              <td className="p-3 text-right">100.00%</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-50"
          onClick={addStock}
        >
          + เพิ่มแถว
        </button>
        <button
          className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-50"
          onClick={handleSaveStock}
        >
          บันทึก
        </button>
      </div>
    </div>
  );
}
