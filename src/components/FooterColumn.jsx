export default function FooterColumn({ title, items = [] }) {
  return (
    <div className="mb-6 sm:mb-0">
      <h4 className="font-semibold mb-2 text-base sm:text-lg">{title}</h4>
      <ul className="space-y-1 text-sm sm:text-base">
        {items.map((item, i) => (
          <li
            key={i}
            className="hover:text-green-600 cursor-pointer transition-colors duration-200"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
