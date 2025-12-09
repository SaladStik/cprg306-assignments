export default function Item({ name, quantity, category, onSelect }) {
  return (
    <li
      onClick={onSelect}
      className="bg-slate-800 p-4 rounded-lg cursor-pointer hover:bg-slate-700 transition-colors"
    >
      <p className="text-xl font-semibold">{name}</p>
      <p className="text-slate-400">
        Buy {quantity} in {category}
      </p>
    </li>
  );
}
