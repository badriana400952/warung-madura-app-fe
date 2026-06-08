"use client";

import { Toaster, toast } from "react-hot-toast";

type ToastType = "success" | "error" | "loading";

interface ToastProps {
  type: ToastType;
  message: string;
}

export const AppToaster = () => {
  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      gutter={8}
      containerClassName=""
      containerStyle={{
        top: 82,
      }}
      toastOptions={{
        className: "",
        duration: 5000,
        removeDelay: 1000,
        style: {
          background: "#363636",
          color: "#fff",
        },

        success: {
          duration: 3000,
          style: {
            background: "#22c55e",
            color: "#fff",
          },
          iconTheme: {
            primary: "green",
            secondary: "black",
          },
        },

        error: {
          style: {
            background: "#ef4444",
            color: "#fff",
          },

          iconTheme: {
            primary: "#fff",
            secondary: "#ef4444",
          },
        },
      }}
    />
  );
};

export const onNotif = ({
  type,
  message,
}: ToastProps) => {
  if (type === "success") {
    toast.success(message);
  }

  if (type === "error") {
    toast.error(message);
  }

  if (type === "loading") {
    toast.loading(message);
  }
};