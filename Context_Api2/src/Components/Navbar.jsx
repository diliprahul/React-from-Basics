import { useContext } from "react";
import CartContext from "../Context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-black text-white flex justify-between p-5">

      <h1 className="text-3xl">
        My Shop
      </h1>

      <div className="flex gap-10 text-xl">

        <h2>Home</h2>

        <h2>
          Cart ({cart.length})
        </h2>

      </div>

    </nav>
  );
}

export default Navbar;