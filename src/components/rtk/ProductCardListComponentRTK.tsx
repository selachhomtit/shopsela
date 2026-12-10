"use client";

import Link from "next/link";
import { useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import {
  DEFAULT_PAGE,
  ecommerceApi,
  useAddProductMutation,
  useDeleteProductMutation,
  useGetAllProductsQuery,
  useUpdateProductMutation,
} from "@/redux/services/ecommerce";
import type { Product } from "@/lib/products/product-type";

// tiny inline placeholder so the new product has an image without any host config
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="#e5e7eb"/><text x="60" y="68" font-size="18" text-anchor="middle" fill="#6b7280">NEW</text></svg>`
  );

export default function ProductCardListComponentRTK() {
  const dispatch = useAppDispatch();
  const { data, isLoading, isError } = useGetAllProductsQuery(DEFAULT_PAGE);

  const [addProduct, { isLoading: isAdding }] = useAddProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const [message, setMessage] = useState<string | null>(null);
  const busy = isAdding || isUpdating || isDeleting;

  // DummyJSON only simulates writes (nothing is saved on the server),
  // so we patch the cached list ourselves after each successful response.
  const patchList = (recipe: (products: Product[]) => Product[]) =>
    dispatch(
      ecommerceApi.util.updateQueryData("getAllProducts", DEFAULT_PAGE, (draft) => {
        draft.products = recipe(draft.products);
        draft.total = draft.products.length;
      })
    );

  const handleAdd = async () => {
    setMessage(null);
    try {
      const created = await addProduct({
        title: "New Product",
        description: "Added with RTK Query",
        category: "beauty",
        price: 9.99,
        thumbnail: PLACEHOLDER_IMAGE,
      }).unwrap();
      patchList((products) => [created, ...products]);
      setMessage(`Added "${created.title}" (id ${created.id})`);
    } catch {
      setMessage("Add failed");
    }
  };

  const handleUpdate = async () => {
    const first = data?.products[0];
    if (!first) return;
    setMessage(null);
    try {
      const updated = await updateProduct({
        id: first.id,
        title: `${first.title} (updated)`,
      }).unwrap();
      patchList((products) =>
        products.map((p) => (p.id === first.id ? { ...p, ...updated } : p))
      );
      setMessage(`Updated product ${first.id}`);
    } catch {
      setMessage("Update failed (DummyJSON can't edit products you added locally)");
    }
  };

  const handleDelete = async (id: number) => {
    setMessage(null);
    try {
      await deleteProduct(id).unwrap();
      patchList((products) => products.filter((p) => p.id !== id));
      setMessage(`Deleted product ${id}`);
    } catch {
      setMessage("Delete failed (DummyJSON can't delete products you added locally)");
    }
  };

  if (isLoading) return <h1>Loading ...</h1>;
  if (isError || !data) return <h1>Error....</h1>;

  const first = data.products[0];

  return (
    <section className="flex flex-col gap-8 p-6 lg:flex-row lg:justify-between">
      {/* product list */}
      <div className="flex w-full max-w-[650px] flex-col gap-6">
        {data.products.map((product) => (
          <article key={product.id} className="flex items-center gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-28 w-28 shrink-0 object-contain"
            />
            <div className="flex-1">
              <Link
                href={`/rtk/products/${product.id}`}
                className="text-gray-500 hover:underline"
              >
                {product.title}
              </Link>
              <p className="text-sm">
                x <span className="font-semibold">{product.price}</span>
              </p>
            </div>
            <button
              type="button"
              aria-label={`Delete ${product.title}`}
              disabled={busy}
              onClick={() => handleDelete(product.id)}
              className="h-10 w-10 rounded-full border text-xl text-gray-600 hover:bg-gray-100 disabled:opacity-50"
            >
              ✕
            </button>
          </article>
        ))}
      </div>

      {/* mutation buttons */}
      <div className="flex flex-col items-start gap-4 lg:self-center">
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            disabled={busy}
            onClick={handleAdd}
            className="bg-blue-600 px-8 py-6 text-2xl text-white hover:bg-blue-700 disabled:opacity-50"
          >
            Add Product
          </button>
          <button
            type="button"
            disabled={busy || !first}
            onClick={handleUpdate}
            className="bg-yellow-500 px-8 py-6 text-2xl text-white hover:bg-yellow-600 disabled:opacity-50"
          >
            Update Product
          </button>
          <button
            type="button"
            disabled={busy || !first}
            onClick={() => first && handleDelete(first.id)}
            className="bg-red-600 px-8 py-6 text-2xl text-white hover:bg-red-700 disabled:opacity-50"
          >
            Delete Product
          </button>
        </div>
        {message && <p className="text-sm text-gray-600">{message}</p>}
      </div>
    </section>
  );
}
