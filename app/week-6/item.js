export default function Item({ name, quantity, category }) {
  return (
    <li className="bg-slate-800 p-4 rounded-lg">
      <p className="text-xl font-semibold">{name}</p>
      <p className="text-slate-400">
        Buy {quantity} in {category}
      </p>
    </li>
  );
}
