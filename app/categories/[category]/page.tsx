import { getAllCategories, getPostsByCategory } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";
import Link from "next/link";

interface CategoryPageProps {
  params: { category: string };
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((cat) => ({
    category: encodeURIComponent(cat.name),
  }));
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = decodeURIComponent(params.category);
  const posts = getPostsByCategory(category);
  const categories = getAllCategories();
  const currentCat = categories.find((c) => c.name === category);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 麵包屑 */}
      <nav className="text-sm text-milk-500 dark:text-milk-500 mb-6">
        <Link href="/" className="hover:text-milk-600 dark:hover:text-milk-400 transition-colors">
          首頁
        </Link>
        <span className="mx-2">/</span>
        <span className="text-milk-700 dark:text-milk-300">{category}</span>
      </nav>

      {/* 分類標題 */}
      <div className="text-center mb-8">
        <span className="text-4xl mb-2 block">{currentCat?.icon || "📌"}</span>
        <h1 className="text-2xl font-bold text-milk-900 dark:text-milk-100 mb-2">
          {category}
        </h1>
        <p className="text-milk-500 dark:text-milk-500">
          共 {posts.length} 篇文章
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 文章列表 */}
        <div className="lg:col-span-2 space-y-6">
          {posts.length === 0 ? (
            <div className="card-milk p-8 text-center">
              <p className="text-milk-500 dark:text-milk-500 text-lg">
                📝 這個分類還沒有文章
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>

        {/* 側邊欄 */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
