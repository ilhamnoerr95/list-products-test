"use client";

import { useHookQuery } from "@/hook/useHookQuery";
import { useMemo, useState } from "react";
import Card from "../atom/Card";
import { IRProducts } from "@/types/Product.type";
import CategoryDropdown from "@/components/atom/Dropdown";
import SearchInput from "../atom/Input";
import { useRouter } from "next/navigation";

const ProductCard = () => {
  const router = useRouter();
  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>("");

  // use query tinggal ambil cache data dari server
  const { data, isError } = useHookQuery<IRProducts>({
    queryKey: ["/api/products", "", "dummy"],
    auth: false,
  });

  const categories = Array.from(new Set(data?.products.map((p) => p.category)));

  // karena ada filter data, usememo sangat berguna, agar fungsi ini
  // gak selalu render diluar dari dependencya
  const filteredProducts = useMemo(() => {
    return data?.products.filter((product) => {
      const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());

      const matchCategory = category ? product.category === category : true;

      return matchSearch && matchCategory;
    });
  }, [search, category, data?.products]);

  if (isError) {
    throw new Error("Failed to fetch products");
  }

  return (
    <div className="space-y-6 px-10 py-10 min-h-[100vh] flex flex-col">
      {/* filter section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search...."
          className="bg-white text-black"
        />
        <CategoryDropdown value={category} onChange={setCategory} options={categories} />
      </div>

      {/* Card List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts?.length ? (
          filteredProducts?.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer"
              onClick={() => router.push(`/products/${product.id}`)}
            >
              <h1 className="text-black">{product.title}</h1>
              <span className="text-sm text-gray-500 capitalize mr-2">{product.category}</span>
              <span className="mt-2 font-semibold text-black">${product.price}</span>
            </Card>
          ))
        ) : (
          <p className="text-black">Product not found</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
