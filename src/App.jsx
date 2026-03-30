import ProductCard from "./components/ProductCard";
import products from "./products";
import "./components/ProductCard.css";

function App() {
  return (
    <div>
      <h2 style={{textAlign:"center"}}>Our Products</h2>

      <div className="container">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;