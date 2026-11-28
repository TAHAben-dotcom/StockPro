import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchItems, addItem, deleteItem } from "../redux/itemsSlice";

export default function Products() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.items);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => { dispatch(fetchItems()); }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addItem({ name, price: Number(price), stock: Number(stock) }));
    setName(""); setPrice(""); setStock("");
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Produits</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nom" value={name} onChange={e => setName(e.target.value)} required />
        <input type="number" placeholder="Prix" value={price} onChange={e => setPrice(e.target.value)} required />
        <input type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} required />
        <button type="submit">Ajouter</button>
      </form>
      <ul>
        {list.map(p => (
          <li key={p.id}>
            {p.name} - {p.price} DH - Stock: {p.stock}
            <button onClick={() => dispatch(deleteItem(p.id))}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}