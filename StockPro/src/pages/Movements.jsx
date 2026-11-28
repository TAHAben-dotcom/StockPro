import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovements, addMovement, deleteMovement } from "../redux/movementsSlices";

export default function Movements() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.movements);
  const products = useSelector(state => state.items.list);

  const [form, setForm] = useState({ productId: "", type: "entree", quantity: "", date: "" });

  useEffect(() => {
    dispatch(fetchMovements());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = products.find(p => String(p.id) === String(form.productId));
    if (!product) return alert('Produit introuvable');

    const qty = Number(form.quantity);

    await dispatch(addMovement({
      productId: form.productId,
      type: form.type,
      quantity: qty,
      date: form.date
    }));

    const newStock = form.type === 'entree'
      ? Number(product.stock) + qty
      : Number(product.stock) - qty;

    await fetch(`http://localhost:3001/items/${form.productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock: newStock })
    });

    setForm({ productId: "", type: "entree", quantity: "", date: "" });
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Mouvements</h2>

      <form onSubmit={handleSubmit}>
        <select value={form.productId} onChange={e => setForm({...form, productId: e.target.value})} required>
          <option value="">Choisir produit</option>
          {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>

        <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
          <option value="entree">Entrée</option>
          <option value="sortie">Sortie</option>
        </select>

        <input type="number" placeholder="Quantité" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
        <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
        <button type="submit">Ajouter</button>
      </form>

      <ul>
        {list.map(m => {
          const product = products.find(p => String(p.id) === String(m.productId));
          return (
            <li key={m.id}>
              {m.type} - {product ? product.name : m.productId} - {m.quantity} - {m.date}
              <button onClick={() => dispatch(deleteMovement(m.id))}>Supprimer</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}