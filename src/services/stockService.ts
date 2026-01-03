import { ApiResponse } from "@/types/api";
import { Stock } from "@/types/stock";
import axios from "axios";

const assetApi = axios.create({
    baseURL: "http://localhost:8080/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
});

export const stockService = {
    saveStocks: async (stocks: Stock[]): Promise<ApiResponse> => {
        const stocksWithoutId = stocks.map(({ id, ...remain }) => remain);

        const response = await assetApi.post<ApiResponse>("/stocks", {
            stocks: stocksWithoutId
        });

        return response.data;
    },
}