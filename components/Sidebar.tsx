import Link from "next/link";
import SafeImage from "./SafeImage";
import { getAllCategories, getAllPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export default function Sidebar() {
  const categories = getAllCategories();
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 5);

  return (
    <aside className="space-y-6">
      {/* 公仔小檔案 */}
      <div className="card-milk p-5">
        <h3 className="font-bold text-milk-800 dark:text-milk-200 mb-4 flex items-center gap-2">
          <span>🧸</span>
          <span>公仔小檔案</span>
        </h3>
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-milk-300 dark:border-milk-700 mb-3 bg-milk-200 dark:bg-milk-800">
<SafeImage 
  src="/images/couple.png" 
  alt="一家三口"
  className="w-full h-full object-cover"
/>
          </div>
          <h4 className="font-bold text-milk-800 dark:text-milk-200">一家三口</h4>
          <p className="text-xs text-milk-500 dark:text-milk-500 text-center mt-1">
            分享生活、美食、風景與音樂<br />
            用可愛公仔記錄每一天
          </p>
        </div>
      </div>

      {/* 分類列表 */}
      <div className="card-milk p-5">
        <h3 className="font-bold text-milk-800 dark:text-milk-200 mb-4 flex items-center gap-2">
          <span>📂</span>
          <span>文章分類</span>
        </h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat.name}>
              <Link
                href={`/categories/${encodeURIComponent(cat.name)}/`}
                className="flex items-center justify-between text-sm text-milk-700 dark:text-milk-300 hover:text-milk-500 dark:hover:text-milk-400 transition-colors py-1"
              >
                <span className="flex items-center gap-2">
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </span>
                <span className="text-xs bg-milk-200 dark:bg-milk-800 px-2 py-0.5 rounded-full text-milk-600 dark:text-milk-400">
                  {cat.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 最新文章 */}
      <div className="card-milk p-5">
        <h3 className="font-bold text-milk-800 dark:text-milk-200 mb-4 flex items-center gap-2">
          <span>🆕</span>
          <span>最新文章</span>
        </h3>
        <ul className="space-y-3">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/posts/${post.slug}/`}
                className="block text-sm text-milk-700 dark:text-milk-300 hover:text-milk-500 dark:hover:text-milk-400 transition-colors"
              >
                <span className="line-clamp-2">{post.title}</span>
                <span className="text-xs text-milk-500 dark:text-milk-500 mt-1 block">
                  {formatDate(post.date)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 裝飾小元素 */}
      <div className="card-milk p-4 text-center">
        <div className="flex justify-center gap-3 text-2xl">
          <span className="animate-float" style={{ animationDelay: "0s" }}>🌿</span>
          <span className="animate-float" style={{ animationDelay: "0.5s" }}>🍂</span>
          <span className="animate-float" style={{ animationDelay: "1s" }}>🌸</span>
        </div>
        <p className="text-xs text-milk-500 dark:text-milk-500 mt-2">
          每一天都是新的冒險
        </p>
      </div>
    </aside>
  );
}
