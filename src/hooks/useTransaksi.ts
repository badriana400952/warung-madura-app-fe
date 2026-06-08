import React, { useState } from 'react'
import axios from 'axios';
import { onNotif } from '@/components/Toaster';
export interface ITransaksi {
    id: number;
    total: number;
    bayar: number;
    kembali: number;
    created_at: string;
}
export interface ITransaksiItem {
    id: number;
    transaction_id: number;
    produk_id: number;
    qty: number;
    Price: number;
    Subtotal: number;
}
export interface IOrder {
    total_pembayaran_bulan_ini: number;
    total_qty_bulan_ini: number;
    total_pembayaran_bulan_kemaren: number;
    total_qty_bulan_kemaren: number;

}
const useTransaksi = () => {
    const [transaksi, setTransaksi] = React.useState<ITransaksi[]>([])
    const [transaksiItems, setTransaksiItems] = React.useState<ITransaksiItem[]>([])
    const [order, setOrder] = useState<IOrder>({} as IOrder)

    const [loading, setLoading] = React.useState(false)

    const handleFetchTransaksi = async () => {
        try {
            const response = await axios.get('http://localhost:8080/transaksi')
            const data = await response.data.data
            setTransaksi(data)
            setTransaksi(data.map((item: any, index: number) => ({
                ...item,
                no: index + 1,
            })));
        } catch (error) {
            console.error('Error fetching transaksi:', error)
        }
    }
    const handleFetchTransaksiItems = async () => {
        try {
            const response = await axios.get('http://localhost:8080/transaksi-item')
            const data = await response.data.data
            setTransaksiItems(data.map((item: any, index: number) => ({
                ...item,
                no: index + 1,
            })));
        } catch (error) {
            console.error('Error fetching transaksi:', error)
        }
    }

    const handleTransaksi = async (dataPayload: any) => {
        setLoading(true);
        try {
            await axios.post('http://localhost:8080/transaksi-item', dataPayload)
            setLoading(false)
            onNotif({
                type: "success",
                message: "Transaksi berhasil disimpan",
            })
            return true
        } catch (error: any) {
            console.log({ error })
            setLoading(false)
            onNotif({
                type: "error",
                message:
                    error?.response?.data?.message ||
                    error?.response?.data?.error ||
                    error?.message ||
                    "Terjadi kesalahan",
            });
            return false
        }
    }
    const handleTransaksiItem = async (dataPayload: any) => {
        setLoading(true);
        try {
            await axios.post('http://localhost:8080/transaksi', dataPayload)
            setLoading(false)
            onNotif({
                type: "success",
                message: "Transaksi berhasil disimpan",
            })
            return true
        } catch (error:any) {
            setLoading(false)
            onNotif({
                type: "error",
                message:
                    error?.response?.data?.message ||
                    error?.response?.data?.error ||
                    error?.message ||
                    "Terjadi kesalahan",
            });
            return false
        }
    }
    const handleFetchOrder = async () => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8080/transaksi-item/order')
            const data = await response.data.data

            setOrder(data)
            setLoading(false)
        } catch (error) {
            onNotif({
                type: "error",
                message: "Gagal mengambil data order",
            })
        } finally {
            setLoading(false)
        }
    }

    return { transaksi, handleFetchTransaksi, transaksiItems, handleFetchTransaksiItems, handleTransaksi, loading, handleTransaksiItem, handleFetchOrder, order }

}

export default useTransaksi