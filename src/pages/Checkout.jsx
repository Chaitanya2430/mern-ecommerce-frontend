import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import OrderSummary from "../components/OrderSummary.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatINR } from "../utils.js";

const empty = { name: "", phone: "", address: "", city: "", state: "", pin: "" };

export default function Checkout() {
  const { items, total, clear } = useCart();
  const [form, setForm] = useState(empty);
  const [payment, setPayment] = useState("card");
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  if (order) {
    return (
      <section className="center empty-state">
        <h1>Order placed</h1>
        <p>Your order <strong>{order.id}</strong> for {formatINR(order.total)} is confirmed.</p>
        <p className="muted">We will send updates to your phone.</p>
        <Link className="btn btn--primary" to="/catalogue">Continue shopping</Link>
      </section>
    );
  }
  if (!items.length) return <Navigate to="/cart" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter your full name.";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a 10-digit phone number.";
    if (!form.address.trim()) e.address = "Enter your address.";
    if (!form.city.trim()) e.city = "Enter your city.";
    if (!form.state.trim()) e.state = "Enter your state.";
    if (!/^\d{6}$/.test(form.pin)) e.pin = "Enter a 6-digit PIN code.";
    return e;
  };

  const place = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    // Component 4: POST /api/orders here.
    setOrder({ id: "ORD-" + Math.floor(1000 + Math.random() * 9000), total });
    clear();
  };

  const field = (name, label, props = {}) => {
    const { wide, ...rest } = props;
    return (
      <label className={wide ? "wide" : ""}>{label}
        <input name={name} value={form[name]} onChange={change} aria-invalid={!!errors[name]} {...rest} />
        {errors[name] && <span className="error">{errors[name]}</span>}
      </label>
    );
  };

  return (
    <section>
      <h1>Checkout</h1>
      <div className="cart">
        <div className="checkout">
          <h2>Shipping address</h2>
          <div className="formgrid">
            {field("name", "Full name", { autoComplete: "name" })}
            {field("phone", "Phone", { inputMode: "numeric", maxLength: 10 })}
            {field("address", "Address", { wide: true, autoComplete: "street-address" })}
            {field("city", "City")}
            {field("state", "State")}
            {field("pin", "PIN code", { inputMode: "numeric", maxLength: 6 })}
          </div>
          <h2>Payment method</h2>
          {[["card", "Credit / debit card"], ["upi", "UPI"], ["cod", "Cash on delivery"]].map(([v, l]) => (
            <label key={v} className="check">
              <input type="radio" name="pay" checked={payment === v} onChange={() => setPayment(v)} /> {l}
            </label>
          ))}
        </div>
        <OrderSummary>
          <ul className="mini">
            {items.map((i) => <li key={i.id}>{i.name} x {i.qty}</li>)}
          </ul>
          <button className="btn btn--primary btn--block" onClick={place}>Place order</button>
        </OrderSummary>
      </div>
    </section>
  );
}
