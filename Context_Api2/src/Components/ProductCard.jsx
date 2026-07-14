import { useContext } from "react";
import CartContext from "../Context/CartContext";

function ProductCard({ name, price }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border-2 rounded-3xl p-5 w-70 bg-white">

      <h2 className="text-3xl">
        {name}
      </h2>

      <p className="mt-3 text-xl">
        ₹ {price}
      </p>

      <button
        onClick={() =>
          addToCart({
            name,
            price,
          })
        }
        className="border-2 rounded-3xl p-2 mt-5"
      >
        Add To Cart
      </button>

    </div>
  );
}

export default ProductCard;