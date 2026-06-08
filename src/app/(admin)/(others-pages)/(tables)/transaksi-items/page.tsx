"use client";

import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { useGlobal } from "@/context/VariabelContext";
import useTransaksi from "@/hooks/useTransaksi";
import { formatRupiah } from "@/page/form-produk";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function TransaksiPage() {
  const { handleTransaksi, handleTransaksiItem, loading } = useTransaksi()
  const { transaksi } = useGlobal();
  const [hargaDisplay, setHargaDisplay] = useState<string>("");
  const [payload, setPayload] = useState<number>(0);
  const router = useRouter()
  console.log(transaksi)
  useEffect(() => {
    if (transaksi.length === 0) {
      router.push("/produk")
    }
  }, [])
  // TOTAL BELANJA
  const total = transaksi.reduce((acc, item) => acc + item.harga, 0);

  // KEMBALIAN
  const change = payload - total;

  const onHandleBayar = async () => {
    const dataPayload = {
      bayar: total,
      items: transaksi.map((item) => ({
        produk_id: item.id,
        qty: item.jumlah,
      }))
    }
    const payloadTransaksiItem = {
      total: total,
      bayar: payload,
      kembali: change,
    }
    const isSuccess = await handleTransaksi(dataPayload);
    if (isSuccess) {
      await handleTransaksiItem(payloadTransaksiItem)
    }
  };

  const handleHargaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    setHargaDisplay(formatRupiah(rawValue));
    setPayload(rawValue ? Number(rawValue) : 0);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row gap-10 items-center justify-center p-5 bg-gray-100">

      {/* FORM */}
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
          <div>
            <Label>Uang Pembeli</Label>

            <Input
              type="text"
              placeholder="Rp 0"
              value={hargaDisplay}
              onChange={handleHargaChange}
            />
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <p>Total Belanja</p>
              <p>Rp {total.toLocaleString("id-ID")}</p>
            </div>

            <div className="flex justify-between">
              <p>Bayar</p>
              <p>Rp {payload.toLocaleString("id-ID")}</p>
            </div>

            <div className="flex justify-between font-bold text-lg">
              <p>Kembalian</p>

              <p
                className={
                  change < 0 ? "text-red-500" : "text-green-600"
                }
              >
                Rp {change.toLocaleString("id-ID")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* STRUK */}
      <div className="flex flex-col items-center">
        <div className="w-[350px] bg-white shadow-2xl p-6 font-mono">

          {/* HEADER */}
          <div className="text-center border-b border-dashed border-gray-400 pb-4">
            <h1 className="text-2xl font-bold tracking-widest">
              TANDA TERIMA PENJUALAN
            </h1>

            <p className="mt-2 text-sm font-semibold">
              Warung Madura
            </p>

            <p className="text-xs text-gray-500 mt-2">
              Alamat Lorem Ipsum, 12345
            </p>

            <p className="text-xs text-gray-500">
              Tel : +62 812 3456 789
            </p>
          </div>

          {/* DATE */}
          <div className="text-center py-4 border-b border-dashed border-gray-400 text-sm">
            {new Date().toLocaleString("id-ID")}
          </div>

          {/* TABLE */}
          <div className="py-4 border-b border-dashed border-gray-400">
            <div className="grid grid-cols-12 text-xs font-bold mb-3">
              <p className="col-span-2">QTY</p>
              <p className="col-span-7">ITEM</p>
              <p className="col-span-3 text-right">AMT</p>
            </div>

            {transaksi.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 text-xs mb-2"
              >
                <p className="col-span-2">{item.jumlah}</p>

                <p className="col-span-7 truncate">
                  {item.nama}
                </p>

                <p className="col-span-3 text-right">
                  Rp {item.harga.toLocaleString("id-ID")}
                </p>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          <div className="py-4 border-b border-dashed border-gray-400 space-y-2">
            <div className="flex justify-between text-sm font-bold">
              <p>Total</p>
              <p>Rp {total.toLocaleString("id-ID")}</p>
            </div>

            <div className="flex justify-between text-sm">
              <p>Cash</p>
              <p>Rp {payload.toLocaleString("id-ID")}</p>
            </div>

            <div className="flex justify-between text-sm">
              <p>Change</p>
              <p>Rp {change.toLocaleString("id-ID")}</p>
            </div>
          </div>

          {/* FOOTER */}
          <div className="text-center pt-6">
            <p className="font-bold tracking-widest text-lg">
              THANK YOU!
            </p>

            <div className="flex justify-center gap-[2px] mt-6">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className={`bg-black ${i % 2 === 0 ? "w-[2px]" : "w-[1px]"
                    } h-14`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={onHandleBayar}
          disabled={payload < total}
          className="mt-5 w-[320px] rounded-xl bg-black py-4 text-white font-semibold text-lg hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {!loading ? "Bayar Sekarang" : "Loading"}
        </button>
      </div>
    </div>
  );
}