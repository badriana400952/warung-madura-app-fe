"use client";

import React from "react";
import Button from "@/components/ui/button/Button";
import useProduk, { IProdukForm } from "@/hooks/useProduk";
import { ImageDefault } from "@/icons";
import Image from "next/image";
import ComponentCard from "../components/common/ComponentCard";
import FileInput from "../components/form/input/FileInput";
import Input from "../components/form/input/InputField";
import Label from "../components/form/Label";


export   const formatRupiah = (value: string) => {
    const numberString = value.replace(/\D/g, "");
    return new Intl.NumberFormat("id-ID").format(
      Number(numberString)
    );
  };

export default function FromProduk() {
  const { handleSUbmit, loading } = useProduk()
  const [files, setFile] = React.useState<File | null>(null);
  const [payload, setPayload] = React.useState({} as IProdukForm)
  const [hargaDisplay, setHargaDisplay] = React.useState("");
  
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      setFile(file);
    }
  };


  const handleHargaChange = ( e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    setHargaDisplay(formatRupiah(rawValue));

    setPayload({
      ...payload,
      harga: Number(rawValue),
    });
  };

  const handleSubmitProduk = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("nama", payload.nama);
    formData.append("harga", payload.harga.toString());
    formData.append("stok", payload.stok.toString());

    if (files) {
      formData.append("image", files);
    }
    // cek isi formdata
    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    await handleSUbmit(formData);
    setPayload({} as IProdukForm);
    setHargaDisplay("");
    setFile(null);
  };

  return (
    <form className="space-y-6">
      <ComponentCard title="Tambah Produk Warung Madura">
        <div className="space-y-6">
          <div>
            <Label>Nama Produk</Label>
            <Input
              type="text"
              value={payload.nama || ""}
              onChange={(e) =>
                setPayload({
                  ...payload,
                  nama: e.target.value,
                })
              }
            />
          </div>

          <div className="flex gap-2 justify-between w-full">
            <div className="w-full">
              <Label>Harga Produk</Label>

              <Input
                type="text"
                placeholder="Rp 0"
                value={hargaDisplay}
                onChange={handleHargaChange}
              />
            </div>

            <div className="w-full">
              <Label>Stok</Label>

              <Input
                type="number"
                placeholder="0"
                value={payload.stok || ""}
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    stok: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
        </div>
      </ComponentCard>

      <div className="flex flex-col lg:flex-row justify-between gap-6 w-full">
        <ComponentCard title="Foto Produk" className="w-full">
          <div className="space-y-2">
            <Label>Upload file</Label>

            <FileInput
              onChange={handleFileChange}
              className="custom-class"
            />
          </div>
        </ComponentCard>

        <div className="w-full h-[400px] relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
          {files !== null ? (
            <Image
              src={URL.createObjectURL(files)}
              alt="preview"
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <ImageDefault className="w-60 h-60 text-gray-200" />
            </div>
          )}
        </div>
      </div>

      <div className="w-full">
        <Button
          type="submit"
          className="w-full"
          onClick={handleSubmitProduk}
        >
          {loading ? "Menyimpan..." : "Simpan Produk"}
        </Button>
      </div>
    </form>
  );
}