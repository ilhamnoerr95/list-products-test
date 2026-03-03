import HydrationProvider, { PrefetchQueries } from "@/components/template/react-query/Hydration";
import { configQueryOptions } from "@/lib/QueryOptions";
import ProductCard from "@/components/template/ProductPage";
import { IProduct } from "@/types/Product.type";

const Page = () => {
  // fetch dari server
  const queries: PrefetchQueries<IProduct | null>[] = [
    {
      ...configQueryOptions({ queryKey: ["/api/products", "", "dummy"], auth: false }),
    },
  ];

  return (
    // hydrate
    <div className=" bg-gray-100">
      <HydrationProvider queries={queries}>
        <ProductCard />
      </HydrationProvider>
    </div>
  );
};

export default Page;
