import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Transaksi from "@/page/transaksi";
import TransaksiItems from "@/page/transaksi-items";

export default function BasicTables() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Warung Madura" />
      <div className="space-y-6">
        <ComponentCard title="Table Transaksi">
          <TransaksiItems />
        </ComponentCard>
      </div>
    </div>
  );
}
