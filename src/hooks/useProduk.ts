import React, { useState } from 'react'
import axios from 'axios';
import { onNotif } from '@/components/Toaster';
export interface IProduk {
    id: number;
    nama: string;
    harga: number;
    stok: number;
    image: string;
}
export interface IProdukForm {
    id: number;
    nama: string;
    harga: number;
    stok: number;
    image: File | null;
}
const useProduk = () => {
    const [produk, setProduk] = useState<IProduk[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    const[params, setParams] = useState({
        nama: "",
    })
    const handleFetchProduk = async () => {
        setLoading(true)
        try {
            const response = await axios.get('http://localhost:8080/produk', {params})
            const data = await response.data.data
            setProduk(data)
            setLoading(false)
        } catch (error) {
            onNotif({
                type: "error",
                message: "Gagal mengambil data produk",
            })
        } finally {
            setLoading(false)
        }
    }

    const handleSUbmit = async (payload: FormData) => {
        setLoading(true)
        try {
            await axios.post('http://localhost:8080/produk', payload)
            setLoading(false)
            onNotif({
                type: "success",
                message: "Produk berhasil disimpan",
            })
        } catch (error) {
            setLoading(false)
            onNotif({
                type: "error",
                message: "Gagal menyimpan produk",
            })
        }
    }
    return { produk, handleFetchProduk, handleSUbmit, loading }
}

export default useProduk