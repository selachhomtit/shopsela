import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  IShopProductsArgs,
  IShopProductsPage,
} from "@/lib/ishop/ishop-type";

export const ishopApi = createApi({
  reducerPath: "ishopApi",
  // "/api/ishop" is rewritten to https://ishop.cheat.casa/api/v1 in next.config.ts
  // (same-origin request, so no CORS problems in the browser)
  baseQuery: fetchBaseQuery({ baseUrl: "/api/ishop" }),
  endpoints: (builder) => ({
    // GET https://ishop.cheat.casa/api/v1/products?page=0&size=12
    getAllProducts: builder.query<IShopProductsPage, IShopProductsArgs | void>({
      query: (args) => {
        const { page = 0, size = 12 } = args ?? {};
        return { url: "/products", params: { page, size } };
      },
    }),
  }),
});

export const { useGetAllProductsQuery: useGetIShopProductsQuery } = ishopApi;
