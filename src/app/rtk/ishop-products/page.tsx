import type { Metadata } from "next";
import IshopProductsTableRTK from "@/components/ishop-products/IshopProductsTableRTK";

export const metadata: Metadata = {
  title: "iShop table",
  description: "Sortable, filterable iShop product table with server pagination.",
};

export default function IshopProductsPage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <IshopProductsTableRTK />
    </div>
  );
}
