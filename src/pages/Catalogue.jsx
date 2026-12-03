import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products, CATEGORIES } from "../data/products.js";

const PAGE_SIZE = 8;

export default function Catalogue() {
  const [params] = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();
  const [cats, setCats] = useState([]);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const list = useMemo(() => {
    let r = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) &&
        (!cats.length || cats.includes(p.category)) &&
        p.price <= maxPrice &&
        p.rating >= minRating
    );
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [q, cats, maxPrice, minRating, sort]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const toggleCat = (c) => {
    setCats(cats.includes(c) ? cats.filter((x) => x !== c) : [...cats, c]);
    setPage(1);
  };

  return (
    <section>
      <div className="toolbar">
        <h1>{q ? `Results for "${q}"` : "All products"} <small>({list.length})</small></h1>
        <div className="toolbar__right">
          <button className="btn btn--ghost filter-btn" onClick={() => setFiltersOpen(!filtersOpen)}>Filters</button>
          <label className="inline">Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="relevance">Relevance</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="catalogue">
        <aside className={`filters ${filtersOpen ? "is-open" : ""}`}>
          <h2>Filters</h2>
          <fieldset>
            <legend>Category</legend>
            {CATEGORIES.map((c) => (
              <label key={c} className="check">
                <input type="checkbox" checked={cats.includes(c)} onChange={() => toggleCat(c)} /> {c}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Max price: Rs. {maxPrice}</legend>
            <input type="range" min="300" max="5000" step="100" value={maxPrice}
              onChange={(e) => { setMaxPrice(+e.target.value); setPage(1); }} />
          </fieldset>
          <fieldset>
            <legend>Rating</legend>
            {[0, 4, 4.5].map((r) => (
              <label key={r} className="check">
                <input type="radio" name="rating" checked={minRating === r} onChange={() => { setMinRating(r); setPage(1); }} />
                {" "}{r === 0 ? "Any" : `${r} & up`}
              </label>
            ))}
          </fieldset>
        </aside>

        <div>
          {visible.length ? (
            <div className="grid">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          ) : (
            <p className="empty">No products match your filters. Clear a filter to see more.</p>
          )}
          {pages > 1 && (
            <nav className="pager" aria-label="Pagination">
              <button className="btn btn--ghost" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} className={`btn ${current === i + 1 ? "btn--primary" : "btn--ghost"}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
              <button className="btn btn--ghost" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
