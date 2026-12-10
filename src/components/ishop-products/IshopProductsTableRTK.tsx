"use client";

import * as React from "react";
import type { PaginationState } from "@tanstack/react-table";

import { useGetIShopProductsQuery } from "@/redux/services/ishop";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function IshopProductsTableRTK() {
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 12,
  });

  // RTK Query: GET /products?page=<pageIndex>&size=<pageSize>
  // `data` keeps the previous page while the next one is loading.
  const { data, isLoading, isFetching, isError, refetch } =
    useGetIShopProductsQuery({
      page: pagination.pageIndex,
      size: pagination.pageSize,
    });

  if (isLoading) return <h1>Loading ...</h1>;

  if (isError || !data) {
    return (
      <div className="flex items-center gap-4">
        <h1>Error....</h1>
        <button className="rounded-md border px-3 py-1 text-sm" onClick={refetch}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <DataTable
      columns={columns}
      data={data.content}
      rowCount={data.totalElements}
      pagination={pagination}
      onPaginationChange={setPagination}
      getRowId={(row) => row.uuid}
      filterColumn="name"
      filterPlaceholder="Filter products by name..."
      isFetching={isFetching}
    />
  );
}
