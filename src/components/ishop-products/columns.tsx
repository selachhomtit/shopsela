"use client";

import { createColumnHelper, type Column } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { IShopProduct } from "@/lib/ishop/ishop-type";
import type { DataTableFeatures } from "./data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, IShopProduct>();

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// TODO: connect these to RTK Query mutations once the update / delete
// endpoints of the iShop API are known.
function handleUpdate(product: IShopProduct) {
  console.log("Update product:", product.uuid);
}

function handleDelete(product: IShopProduct) {
  console.log("Delete product:", product.uuid);
}

function SortableHeader<TValue>({
  column,
  title,
}: {
  column: Column<DataTableFeatures, IShopProduct, TValue>;
  title: string;
}) {
  return (
    <Button
      variant="ghost"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {title}
      <ArrowUpDown className="ml-2 h-4 w-4" />
    </Button>
  );
}

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.display({
    id: "thumbnail",
    header: "Image",
    cell: ({ row }) => {
      const { thumbnail, name } = row.original;
      return thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={thumbnail}
          alt={name}
          referrerPolicy="no-referrer"
          className="h-12 w-12 rounded-md border object-contain"
        />
      ) : (
        <div className="h-12 w-12 rounded-md border bg-muted" />
      );
    },
    enableSorting: false,
  }),

  columnHelper.accessor("name", {
    header: ({ column }) => <SortableHeader column={column} title="Name" />,
  }),

  columnHelper.accessor((row) => row.category?.name ?? "—", {
    id: "category",
    header: ({ column }) => <SortableHeader column={column} title="Category" />,
  }),

  columnHelper.accessor("priceOut", {
    id: "price",
    header: ({ column }) => (
      <div className="text-right">
        <SortableHeader column={column} title="Price" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right font-medium">
        {currency.format(row.original.priceOut)}
      </div>
    ),
  }),

  columnHelper.accessor("discount", {
    header: ({ column }) => (
      <div className="text-right">
        <SortableHeader column={column} title="Discount" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right">{row.original.discount}%</div>
    ),
  }),

  columnHelper.accessor("stockQuantity", {
    id: "stock",
    header: ({ column }) => (
      <div className="text-right">
        <SortableHeader column={column} title="Stock" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right">{row.original.stockQuantity}</div>
    ),
  }),

  columnHelper.accessor("availability", {
    header: "Status",
    cell: ({ row }) => (row.original.availability ? "In stock" : "Out of stock"),
    enableSorting: false,
  }),

  columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" className="h-8 w-8 p-0" />}
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleUpdate(product)}>
                Update
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => handleDelete(product)}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableHiding: false,
  }),
]);
