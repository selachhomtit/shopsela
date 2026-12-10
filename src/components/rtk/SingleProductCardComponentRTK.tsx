"use client";

import { useGetSingleProductByIdQuery } from "@/redux/services/ecommerce";

type ProductIdType = {
  id: number;
};

export default function SingleProductCardComponentRTK({ id }: ProductIdType) {
  const { data, isLoading, isError } = useGetSingleProductByIdQuery(id);

  if (isLoading) return <h1>Loading ...</h1>;
  if (isError || !data) return <h1>Error....</h1>;

  return (
    <div>
      ProductID: {id} <br />
      Product title: {data.title}
    </div>
  );
}
