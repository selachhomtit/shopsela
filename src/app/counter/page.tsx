import type { Metadata } from "next";
import ProductCartComponent from "@/components/cart/ProductCartComponent";
import ProductListComponent from "@/components/cart/ProductListComponent";

export const metadata: Metadata = {
  title: "Counter and cart",
  description: "Redux Toolkit counter and shopping cart practice.",
};

export default function CounterPage() {
  return (
    <div className="container flex gap-3 mx-auto ">
    <ProductCartComponent/>

    <ProductListComponent/>
    </div>
  )
}
