"use client";

import React, { useState } from "react";
import Image from "next/image";
import DataTable from "@/components/tables/DataTable";
import Badge from "@/components/ui/badge/Badge";
import useTransaksi, { ITransaksi } from "@/hooks/useTransaksi";




export default function Transaksi() {
  const { transaksi, handleFetchTransaksi } = useTransaksi()

  React.useEffect(() => {
    handleFetchTransaksi()
  }, [])

  return (
    <DataTable
      data={transaksi as ITransaksi[]}
      pageSize={10}
      columns={[
        {
          key: "no",
          title: "No",
        },
        {
          key: "total",
          title: "Total",
          render: (record: ITransaksi) => (
            <span >{record.total.toLocaleString("id-ID")}</span>
          ),
        },
        {
          key: "bayar",
          title: "Bayar",
          render: (record: ITransaksi) => (
            <span >{record.bayar.toLocaleString("id-ID")}</span>
          ),
        },
        {
          key: "kembali",
          title: "Kembalian",
          render: (record: ITransaksi) => (
            <span >{record.kembali.toLocaleString("id-ID")}</span>
          ),
        },
        {
          key: "created_at",
          title: "Created At",
          render: (record: ITransaksi) => (
            <span >{new Date(record.created_at).toLocaleString()}</span>
          ),
        },
      ]}
    />
  );
}