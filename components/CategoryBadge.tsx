interface CategoryBadgeProps {
  category: string;
  size?: "sm" | "md";
}

const iconMap: Record<string, string> = {
  "生活隨筆": "📝",
  "美食地圖": "🍜",
  "風景散步": "🌿",
  "音樂創作": "🎵",
  "公仔日常": "🧸",
};

export default function CategoryBadge({ category, size = "sm" }: CategoryBadgeProps) {
  const icon = iconMap[category] || "📌";
  const sizeClasses = size === "sm" 
    ? "text-xs px-2 py-0.5" 
    : "text-sm px-3 py-1";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-milk-200 dark:bg-milk-800 text-milk-700 dark:text-milk-300 ${sizeClasses}`}>
      <span>{icon}</span>
      <span>{category}</span>
    </span>
  );
}
