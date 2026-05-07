"use client";

import Link from "next/link";
import { useCart } from "../context/context";

export default function Navbar() {
  const { cartItems } = useCart();

  return (
    <nav className="flex items-center justify-between bg-black text-white px-8 py-4">
      <h1 className="text-2xl font-bold">
        E-Store
      </h1>

      <div className="flex gap-6 items-center">
        <Link href="/">Home</Link>

        <Link href="/products">
          Products
        </Link>

        <Link href="/about">
          About
        </Link>

        <Link href="/cart">
  <div className="bg-white text-black px-4 py-1 rounded-full font-semibold cursor-pointer">
    Cart: {cartItems.length}
  </div>
</Link>
      </div>
    </nav>
  );
}