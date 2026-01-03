export type Stock = {
  id: string;
  symbol: string;
  amount: number;
  orderNo: number;
  exPercentage: number;
};

export type AdjustedValue = {
  id: string;
  percentage: number;
  amount: string;
  difference: string;
};
