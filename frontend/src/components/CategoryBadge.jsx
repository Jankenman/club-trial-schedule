import { CATEGORY_COLORS } from "../constants/categories";

const CategoryBadge = ({ category }) => {
  const color = CATEGORY_COLORS[category] || "bg-gray-500";
  return (
    <span
      className={`size-4 block text-center leading-4 ${color} text-white text-xs font-bold rounded`}
      aria-hidden="true"
    >
      {category[0]}
    </span>
  );
};

export { CategoryBadge };
