
import { useEffect, useState } from "react";
import "./App.css";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: {
    rate: number;
    count: number;
  };
}

const App = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="loading">Loading Products...</h2>;
  }

  return (
    <div className="app">


      <header className="header">
  <span className="header-subtitle">DISCOVER OUR COLLECTION</span>
  <h1>Find Your Perfect Products</h1>
  <p>
    Explore our handpicked collection of quality products,
    great deals, and everyday essentials — all in one place.
  </p>
</header>

      <div className="product-container">
        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <div className="image-container">
              <img
                src={product.image}
                alt={product.title}
              />
            </div>

            <div className="product-details">
              <span className="category">
                {product.category}
              </span>

              <h2>{product.title}</h2>


              <div className="rating">
                <span>⭐ {product.rating.rate}</span>
                <span>
                  ({product.rating.count} reviews)
                </span>
              </div>

              <div className="product-footer">
                <h3>${product.price.toFixed(2)}</h3>
                <button>Add to Cart</button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
