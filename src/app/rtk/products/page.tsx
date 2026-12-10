import type { Metadata } from "next";
import ProductCardListComponentRTK from "@/components/rtk/ProductCardListComponentRTK";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse the product list and try add, update and delete with RTK Query.",
};

export default function RtkProductsPage() {
  return <ProductCardListComponentRTK />;
}
