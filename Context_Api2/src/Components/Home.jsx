import ProductCard from "./ProductCard";

function Home() {
  return (
    <div className="bg-gray-500 h-120">

      <h1 className="text-5xl text-center pt-5">
        Products
      </h1>

      <div className="flex justify-evenly mt-15">

        <ProductCard
          name="Laptop"
          price={55000}
        />

        <ProductCard
          name="Phone"
          price={20000}
        />

        <ProductCard
          name="Headphones"
          price={3000}
        />

      </div>

    </div>
  );
}

export default Home;