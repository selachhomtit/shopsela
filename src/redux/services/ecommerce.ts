import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  DeleteProductResponse,
  NewProduct,
  Product,
  ProductsQueryArgs,
  ProductsResponse,
  UpdateProductArgs,
} from "@/lib/products/product-type";

// the list page always asks for this page, so mutations can patch its cache
export const DEFAULT_PAGE: ProductsQueryArgs = { limit: 12, skip: 0 };

export const ecommerceApi = createApi({
  reducerPath: "ecommerceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "https://dummyjson.com",
  }),
  endpoints: (builder) => ({
    // GET all products (with pagination)
    getAllProducts: builder.query<ProductsResponse, ProductsQueryArgs | void>({
      query: (args) => {
        const { limit = 12, skip = 0 } = args ?? {};
        return { url: "/products", params: { limit, skip } };
      },
    }),

    // GET single product by id
    getSingleProductById: builder.query<Product, number>({
      query: (id) => ({ url: `/products/${id}` }),
    }),

    // POST add product
    addProduct: builder.mutation<Product, NewProduct>({
      query: (body) => ({ url: "/products/add", method: "POST", body }),
    }),

    // PUT update product
    updateProduct: builder.mutation<Product, UpdateProductArgs>({
      query: ({ id, ...patch }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body: patch,
      }),
    }),

    // DELETE product
    deleteProduct: builder.mutation<DeleteProductResponse, number>({
      query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetSingleProductByIdQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = ecommerceApi;
