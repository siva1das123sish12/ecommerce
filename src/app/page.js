import Link from "next/link";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section
        className="relative h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* HERO CONTENT */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Modern E-Commerce Store
          </h1>

          <p className="mt-6 text-lg md:text-2xl text-gray-300 max-w-3xl">
            Discover premium electronics and modern gadgets with the best shopping experience.
          </p>

          <Link href="/products">
            <button className="bg-white text-black px-8 py-4 rounded-lg mt-8 font-semibold hover:bg-gray-200 transition">
              Shop Now
            </button>
          </Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="p-10 bg-gray-100">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-bold">
            Featured Collection
          </h2>

          <Link
            href="/products"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products
            .filter((product) => product.featured)
            .map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
        </div>
      </section>
    </div>
  );
}