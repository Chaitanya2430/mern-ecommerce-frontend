import { useCart } from "../context/CartContext.jsx";
import { formatINR } from "../utils.js";

export default function CartItem({ item }) {
  const { setQty, remove } = useCart();
  return (
    <li className="cartitem">
      <div className="cartitem__img" style={{ background: item.tone }} aria-hidden="true">{item.name.charAt(0)}</div>
      <div className="cartitem__info">
        <h3>{item.name}</h3>
        <p className="muted">{formatINR(item.price)} each</p>
        <button className="linklike" onClick={() => remove(item.id)}>Remove</button>
      </div>
      <div className="stepper" aria-label={`Quantity for ${item.name}`}>
        <button onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease quantity">-</button>
        <span>{item.qty}</span>
        <button onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase quantity">+</button>
      </div>
      <p className="cartitem__total">{formatINR(item.price * item.qty)}</p>
    </li>
  );
}
