import { products } from "../../../data/products";

export default async function ProductDetails({ params }) {
  const resolvedParams = await params;

  const product = products.find(
    (item) => item.id === Number(resolvedParams.id)
  );

  if (!product) {
    return (
      <h1 className="p-10 text-3xl">
        Product Not Found
      </h1>
    );
  }

  return (
    <div className="p-10">
      <div className="grid md:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-xl"
        />

        <div>
          <h1 className="text-5xl font-bold">
            {product.name}
          </h1>

          <p className="text-3xl text-gray-600 mt-6">
            ₹{product.price}
          </p>

          <p className="mt-6 text-lg text-gray-700">
            Premium quality electronic product with modern features and excellent performance.
          </p>

          <button className="bg-black text-white px-8 py-4 rounded-lg mt-8">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}