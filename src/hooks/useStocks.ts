import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Stock } from "@/types/stock";
import { stockService } from "@/services/stockService";
import Swal from "sweetalert2";

export const useSaveStock = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (stocks: Stock[]) => stockService.saveStocks(stocks),
        onMutate: () => {
            Swal.fire({
                title: "กำลังบันทึกข้อมูล...",
                text: "กรุณารอสักครู่",
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                },
            });
        },
        onSuccess: (data) => {
            Swal.fire({
                icon: "success",
                title: "สำเร็จ!",
                text: data.message || "บันทึกข้อมูลเรียบร้อยแล้ว",
                timer: 2000,
                showConfirmButton: false,
            });
            queryClient.invalidateQueries({ queryKey: ["stocks"] });
        },
        onError: (error: any) => {
            const errorMsg = error.response?.data?.error || "เกิดข้อผิดพลาดในการบันทึก";
            Swal.fire({
                icon: "error",
                title: "เกิดข้อผิดพลาด",
                text: errorMsg,
            });
        },
    });
};