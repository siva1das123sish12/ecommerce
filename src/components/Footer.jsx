import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold">
            E-Store
          </h2>

          <p className="mt-3 text-sm text-gray-400">
            Premium electronics and modern gadgets.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-3">
            Links
          </h3>

          <div className="flex flex-col gap-1 text-sm text-gray-400">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/about">About</Link>
            <Link href="/cart">Cart</Link>
          </div>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-lg font-semibold mb-3">
            Support
          </h3>

          <div className="flex flex-col gap-1 text-sm text-gray-400">
            <p>Help Center</p>
            <p>Privacy Policy</p>
            <p>Shipping Info</p>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold mb-3">
            Contact
          </h3>

          <div className="flex flex-col gap-1 text-sm text-gray-400">
            <p>support@estore.com</p>
            <p>+91 7008334112</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © 2026 E-Store. All rights reserved.
      </div>
    </footer>
  );
}