import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HERO SECTION */}
      <section
        className="relative h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/about.jpg')",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* HERO CONTENT */}
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold">
            About E-Store
          </h1>

          <p className="mt-6 text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Your trusted destination for premium electronics,
            modern gadgets, and cutting-edge technology products.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <div>
          <img
            src="/about.jpg"
            alt="About E-Store"
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* TEXT */}
        <div>
          <h2 className="text-4xl font-bold">
            Who We Are
          </h2>

          <p className="mt-6 text-lg text-gray-700 leading-8">
            E-Store is a modern e-commerce platform focused on delivering
            premium electronic products with a seamless online shopping
            experience.
          </p>

          <p className="mt-4 text-lg text-gray-700 leading-8">
            We provide high-quality gadgets, gaming accessories,
            laptops, smartphones, and smart devices from trusted brands
            around the world.
          </p>

          <Link href="/products">
            <button className="bg-black text-white px-8 py-4 rounded-lg mt-8 hover:bg-gray-800 transition">
              Explore Products
            </button>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="bg-gray-100 p-8 rounded-2xl shadow">
              <h3 className="text-2xl font-bold mb-4">
                Premium Products
              </h3>

              <p className="text-gray-700">
                Carefully selected high-quality electronics and gadgets.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-2xl shadow">
              <h3 className="text-2xl font-bold mb-4">
                Fast Delivery
              </h3>

              <p className="text-gray-700">
                Quick and secure shipping across multiple locations.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-2xl shadow">
              <h3 className="text-2xl font-bold mb-4">
                Secure Payments
              </h3>

              <p className="text-gray-700">
                Safe and trusted payment methods for all customers.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}