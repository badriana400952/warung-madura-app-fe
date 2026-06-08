"use client";
import React, { useEffect } from "react";
import Badge from "../ui/badge/Badge";
import { ArrowDownIcon, ArrowUpIcon, BoxIconLine, GroupIcon } from "@/icons";
import useProduk from "@/hooks/useProduk";
import useTransaksi from "@/hooks/useTransaksi";

export const EcommerceMetrics = () => {

  const { order, handleFetchOrder, loading } = useTransaksi();

  useEffect(() => {
    handleFetchOrder();
  }, []);
  const getPercentageInfo = (
    current: number = 0,
    previous: number = 0
  ) => {
    if (previous === 0) {
      return {
        percentage: current > 0 ? 100 : 0,
        trend: "up",
        text: current > 0 ? " 100%" : "0%",
      };
    }

    const percentage = ((current - previous) / previous) * 100;

    return {
      percentage: Math.abs(Number(percentage.toFixed(2))),
      trend: percentage >= 0 ? "up" : "down",
      text: `${Math.abs(Number(percentage.toFixed(2)))}%`,
    };
  };
  const paymentPercentage = getPercentageInfo(
    order.total_pembayaran_bulan_ini,
    order.total_pembayaran_bulan_kemaren
  );

  const orderPercentage = getPercentageInfo(
    order.total_qty_bulan_ini,
    order.total_qty_bulan_kemaren
  );
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      {/* <!-- Metric Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <GroupIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Pembayaran
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
             Rp. {order.total_pembayaran_bulan_ini?.toLocaleString('id-ID')}
            </h4>
          </div>
          <div
            className={`flex items-center gap-1 text-sm font-medium ${paymentPercentage.trend === "up"
                ? "text-blue-500"
                : "text-red-500"
              }`}
          >
            {paymentPercentage.trend === "up" ? (
              <ArrowUpIcon />
            ) : (
              <ArrowDownIcon />
            )}

            {paymentPercentage.text}
          </div>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoxIconLine className="text-gray-800 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Orders
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {order.total_qty_bulan_ini}
            </h4>
          </div>

          <Badge
            color={orderPercentage.trend === "up" ? "success" : "error"}
          >
            {orderPercentage.trend === "up" ? (
              <ArrowUpIcon />
            ) : (
              <ArrowDownIcon />
            )}

            {orderPercentage.text}
          </Badge>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}
    </div>
  );
};
