import { APICall } from "@/lib/Api";
import type { Metadata } from "next";

// 1️⃣ Create a reusable type for the route params
type ProductPageProps = {
  params: {
    id: string;
  };
};

// 2️⃣ Fully typed generateMetadata
export async function generateMetadata(
  { params }: ProductPageProps
): Promise<Metadata> {
  const product = await APICall({url: "https://dummyjson.com/products", id:params.id});

  return {
    title: product.name,
    openGraph: {
      title: product.name,
    },
    other: {
      breadcrumbLabel: product.name,
    },
  };
}

// 3️⃣ Fully typed page component
export default async function ProductPage({ params }: ProductPageProps) {
  const product = await APICall({url: "https://dummyjson.com/products", id:params.id});

  return (
    <div>
      <h1 className="text-2xl font-bold">{product.name}</h1>
    </div>
  );
}
