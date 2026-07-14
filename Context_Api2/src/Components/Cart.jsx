import { useContext } from "react";
import CartContext from "../Context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } =
    useContext(CartContext);

  return (
    <div className="bg-gray-400 min-h-screen">

      <h1 className="text-5xl text-center pt-5">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <h2 className="text-center mt-10 text-2xl">
          Cart is Empty
        </h2>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-5 w-100 mt-5 ml-150"
            >
              <h2 className="text-2xl">
                {item.name}
              </h2>

              <p className="text-xl">
                ₹ {item.price}
              </p>

              <button
                onClick={() =>
                  removeFromCart(index)
                }
                className="border-2 rounded-3xl p-2 mt-3"
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="text-3xl text-center mt-8">
            Total Items : {cart.length}
          </h2>

          <div className="text-center mt-5">

            <button
              onClick={clearCart}
              className="border-2 rounded-3xl p-3 bg-red-500 text-white"
            >
              Clear Cart
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;