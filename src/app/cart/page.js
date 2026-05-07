"use client";

import { useCart } from "../../context/context";

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-5xl font-bold mb-10">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-xl">
          Your cart is empty.
        </p>
      ) : (
        <div className="grid gap-6">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border p-4 rounded-xl bg-white shadow"
            >
              <div className="flex items-center gap-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-lg"
                />

                <div>
                  <h2 className="text-2xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-lg text-gray-600 mt-2">
                    ₹{item.price}
                  </p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(index)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="bg-white p-6 rounded-xl shadow mt-6">
            <h2 className="text-3xl font-bold">
              Total: ₹{totalPrice}
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}