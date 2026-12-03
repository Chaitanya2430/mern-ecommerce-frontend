import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { formatINR } from "../utils.js";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="card">
      <div className="card__img" style={{ background: product.tone }} aria-hidden="true">
        <span>{product.name.charAt(0)}</span>
      </div>
      <div className="card__body">
        <p className="card__cat">{product.category}</p>
        <h3 className="card__name">{product.name}</h3>
        <p className="card__rating">{product.rating.toFixed(1)} / 5</p>
        <p className="card__price">{formatINR(product.price)}</p>
        <button className="btn btn--primary btn--block" onClick={onAdd}>
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
