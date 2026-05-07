import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export default function ProductsPage() {
  return (
    <div className="p-10">
      <h1 className="text-5xl font-bold mb-10">
        Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}