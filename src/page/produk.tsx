"use client";

import { Modal } from "@/components/ui/modal";
import { useGlobal } from "@/context/VariabelContext";
import { useModal } from "@/hooks/useModal";
import useProduk from "@/hooks/useProduk";
import ListPrice from "@/icons/list-price";
import MinusSvg from "@/icons/minus";
import PlusSvg from "@/icons/plus";
import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";

interface Produk {
  id: number;
  nama: string;
  harga: number;
  image: string;
  jumlah: number;
}

export const Products = () => {
  const { setTransaksi, setTotal } = useGlobal();

  const { produk, handleFetchProduk } = useProduk();

  const { isOpen, openModal, closeModal } = useModal();

  const router = useRouter();

  const [checked, setChecked] = useState<Produk[]>([]);

  useEffect(() => {
    handleFetchProduk();
  }, []);

  // TAMBAH KE CART
  const handleAddToCart = (item: Produk) => {
    const existingItem = checked.find((i) => i.id === item.id);

    // JIKA SUDAH ADA
    if (existingItem) {
      const updated = checked.map((i) => {
        if (i.id === item.id) {
          const hargaSatuan = i.harga / i.jumlah;

          const jumlahBaru = i.jumlah + 1;

          return {
            ...i,
            jumlah: jumlahBaru,
            harga: hargaSatuan * jumlahBaru,
          };
        }

        return i;
      });

      setChecked(updated);
    } else {
      // JIKA BELUM ADA
      setChecked((prev) => [
        ...prev,
        {
          ...item,
          jumlah: 1,
        },
      ]);
    }
  };

  // TAMBAH JUMLAH
  const handlePlus = (item: Produk) => {
    const updated = checked.map((items) => {
      if (items.id === item.id) {
        const hargaSatuan = items.harga / items.jumlah;

        const jumlahBaru = items.jumlah + 1;

        return {
          ...items,
          jumlah: jumlahBaru,
          harga: hargaSatuan * jumlahBaru,
        };
      }

      return items;
    });

    setChecked(updated);
  };

  // KURANG JUMLAH
  const handleMinus = (item: Produk) => {
    const updated = checked
      .map((items) => {
        if (items.id === item.id) {
          const hargaSatuan = items.harga / items.jumlah;

          const jumlahBaru = items.jumlah - 1;

          return {
            ...items,
            jumlah: jumlahBaru,
            harga: hargaSatuan * jumlahBaru,
          };
        }

        return items;
      })
      .filter((item) => item.jumlah > 0);

    setChecked(updated);
  };

  // TOTAL PEMBAYARAN
  const totalPembayaran = useMemo(() => {
    return checked.reduce((total, item) => total + item.harga, 0);
  }, [checked]);

  // TOTAL ITEM
  const totalItem = useMemo(() => {
    return checked.reduce((total, item) => total + item.jumlah, 0);
  }, [checked]);

  useEffect(() => {
    setTotal(totalPembayaran);
  }, [totalPembayaran, setTotal]);

  return (
    <div>
      {/* PRODUCTS */}
      <div className="grid grid-cols-2 gap-3 p-3 md:grid-cols-3 xl:grid-cols-5">
        {produk.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* IMAGE */}
            <div className="relative overflow-hidden bg-gray-100">
              <img
                src={item.image}
                alt={item.nama}
                className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* BADGE */}
              <div className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                Produk
              </div>
            </div>

            {/* CONTENT */}
            <div className="space-y-3 p-4">
              <div>
                <h3 className="line-clamp-1 text-sm md:text-lg font-semibold text-gray-800">
                  {item.nama}
                </h3>

                <p className="mt-1 text-xs md:text-sm text-gray-500">
                  Produk berkualitas terbaik
                </p>
              </div>

              {/* PRICE */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <p className="text-lg md:text-2xl font-bold text-gray-900">
                  Rp {item.harga.toLocaleString("id-ID")}
                </p>

                <button
                  className="flex items-center justify-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                  onClick={() => handleAddToCart(item as any)}
                >
                  <ShoppingCart size={16} />
                  Beli
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FLOATING CART */}
      <div className="fixed bottom-5 right-5 z-50">
        <div className="relative group">
          {/* BADGE */}
          {totalItem > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 text-xs flex items-center justify-center bg-red-500 text-white rounded-full shadow-md border border-white animate-bounce">
              {totalItem}
            </span>
          )}

          {/* BUTTON */}
          <div
            onClick={openModal}
            className="w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            <ListPrice className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </div>
        </div>
      </div>

      {/* MODAL */}
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        className="max-w-[700px] h-[85vh] p-4 md:p-6"
      >
        <div className="flex flex-col h-full">
          {/* LIST */}
          <div className="flex-1 overflow-y-auto pr-2">
            {checked.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-400">
                Keranjang kosong
              </div>
            ) : (
              checked.map((item) => {
                return (
                  <div
                    className="grid grid-cols-12 gap-3 bg-gray-100 rounded-lg p-3 mb-4"
                    key={item.id}
                  >
                    {/* IMAGE */}
                    <div className="col-span-3 bg-neutral-200 flex items-center justify-center rounded-lg overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.nama}
                        className="h-20 w-full object-cover"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="col-span-5 flex flex-col justify-center">
                      <p className="text-sm md:text-base font-semibold">
                        Rp {item.harga.toLocaleString("id-ID")}
                      </p>

                      <p className="text-xs md:text-sm text-gray-500">
                        {item.nama}
                      </p>
                    </div>

                    {/* ACTION */}
                    <div className="col-span-4 flex items-center justify-end">
                      <button
                        onClick={() => handleMinus(item)}
                        className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow"
                      >
                        <MinusSvg className="w-4 h-4 text-gray-600" />
                      </button>

                      <span className="mx-3 font-semibold">
                        {item.jumlah}
                      </span>

                      <button
                        onClick={() => handlePlus(item)}
                        className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow"
                      >
                        <PlusSvg className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* FOOTER */}
          {checked.length > 0 && (
            <div className="border-t pt-4 mt-4">
              <div className="w-full flex justify-between items-center rounded-xl p-4 bg-gray-100">
                <div>
                  <p className="text-sm text-gray-500">
                    Total Pembayaran
                  </p>

                  <p className="text-xl font-bold">
                    Rp {totalPembayaran.toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-500">
                    Total Item
                  </p>

                  <p className="text-xl font-bold">
                    {totalItem}
                  </p>
                </div>
              </div>

              {/* BUTTON */}
              <button
                className="w-full mt-4 bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition-colors font-semibold"
                onClick={() => {
                  setTransaksi(checked);
                  setTotal(totalPembayaran);
                  closeModal();

                  router.push("/transaksi-items");
                }}
              >
                Bayar Sekarang
              </button>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};