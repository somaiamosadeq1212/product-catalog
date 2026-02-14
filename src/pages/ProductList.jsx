import { Link, useNavigate } from "react-router-dom";
import products from "../data/products";

export default function ProductList() {
  const navigate = useNavigate();

  return (
    <div className="products-grid">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <p>{product.category}</p>

          <button onClick={() => navigate(`/products/${product.id}`)}>
            View Details
          </button>
        </div>
      ))}
    </div>
  )
}