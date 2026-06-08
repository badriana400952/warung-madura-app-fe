"use client";

import React, { createContext, useContext, useState } from "react";

interface Produk {
  id: number;
  nama: string;
  harga: number;
  image: string;
  jumlah: number;
}

interface GlobalContextType {
  transaksi: Produk[];
  total: number;
  
  setTransaksi: React.Dispatch<React.SetStateAction<Produk[]>>;
  setTotal: React.Dispatch<React.SetStateAction<number>>;
}

const GlobalContext = createContext<GlobalContextType | null>(null);

export const GlobalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [transaksi, setTransaksi] = useState<Produk[]>([]);
  const [total, setTotal] = useState<number>(0);

  return (
    <GlobalContext.Provider value={{ transaksi, setTransaksi, total, setTotal, }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => {
  const context = useContext(GlobalContext);

  if (!context) {
    throw new Error("useGlobal harus digunakan di dalam GlobalProvider");
  }

  return context;
};