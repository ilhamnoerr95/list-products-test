import Card from "@/components/atom/Card";
import { Fetcher } from "@/lib/Fetcher";
import { IProduct } from "@/types/Product.type";
import Image from "next/image";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params;

  // pakai isr karena detail article gak selalu berubah,
  //  pasang revalidate per 1 jam update
  const res = await Fetcher<IProduct>({
    queryKey: [`/api/products/${id}`, "", "dummy"],
    auth: false,
    isr: {
      active: true,
      revalidate: 3600,
    },
  });

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-4xl">
        {/*  Back Button */}
        <Link href="/products" className="inline-block mb-6 text-blue-600 hover:underline">
          ← Back to Products
        </Link>

        {/* Card */}
        <Card>
          <div className="overflow-hidden grid md:grid-cols-2 gap-6 p-6">
            <div className="flex justify-center items-center relative w-full aspect-square">
              <Image
                src={res.thumbnail}
                alt={res.title}
                className="rounded-xl object-contain h-80"
                fill
              />
            </div>

            {/*  Info */}
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2 text-black">{res.title}</h1>

                <p className="text-gray-500 mb-4 capitalize">{res.category}</p>

                <p className="text-gray-700 mb-6">{res.description}</p>

                <div className="flex items-center gap-4 mb-4">
                  <span className="text-2xl font-semibold text-green-600">${res.price}</span>

                  <span className="text-yellow-500">⭐ {res.rating}</span>
                </div>

                <div className="text-sm text-gray-500">Stock: {res.stock}</div>
              </div>

              {/*  Action Button */}
              <button className="mt-6 bg-black text-white py-3 rounded-xl hover:opacity-90 transition cursor-pointer">
                Add to Cart
              </button>
            </div>
          </div>
          {/* Image */}
        </Card>
      </div>
    </div>
  );
};

export default Page;
