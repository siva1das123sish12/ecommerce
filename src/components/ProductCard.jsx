"use client";

import Link from "next/link";
import { useCart } from "../context/context";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-xl p-4 shadow-md w-full bg-white hover:scale-105 transition">
      <Link href={`/products/${product.id}`}>
        <div className="cursor-pointer">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-60 object-cover rounded-lg"
          />

          <h2 className="text-xl font-bold mt-4">
            {product.name}
          </h2>

          <p className="text-gray-600 mt-2">
            ₹{product.price}
          </p>
        </div>
      </Link>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white px-4 py-2 rounded-lg mt-4 w-full"
      >
        Add to Cart
      </button>
    </div>
  );
}