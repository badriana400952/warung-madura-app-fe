"use client";

import DataTable from "@/components/tables/DataTable";
import useTransaksi, { ITransaksiItem } from "@/hooks/useTransaksi";
import React from "react";

 
export default function TransaksiItems() {
  const { transaksiItems, handleFetchTransaksiItems } = useTransaksi()

  React.useEffect(() => {
    handleFetchTransaksiItems()
  }, [])

  return (
    <DataTable
      data={transaksiItems as ITransaksiItem[]}
      pageSize={10}
      columns={[
        {
          key: "no",
          title: "No",
        },
        {
          key: "qty",
          title: "Qty",

        },
        {
          key: "price",
          title: "Harga",

        },
        {
          key: "subtotal",
          title: "Subtotal",

        },

      ]}
    />
  );
}