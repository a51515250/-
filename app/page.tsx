import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";

const POSTS_PER_PAGE = 5;

export default function HomePage() {
  const allPosts = getAllPosts();
  const currentPage = 1;
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
  const posts = allPosts.slice(0, POSTS_PER_PAGE);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 頁首裝飾 */}
      <div className="text-center mb-10">
        <div className="flex justify-center gap-2 text-2xl mb-3">
          <span className="animate-float" style={{ animationDelay: "0s" }}>🏠</span>
          <span className="animate-float" style={{ animationDelay: "0.3s" }}>💕</span>
          <span className="animate-float" style={{ animationDelay: "0.6s" }}>🧸</span>
        </div>
        <h1 className="text-3xl font-bold text-milk-900 dark:text-milk-100 mb-2">
          一家三口
        </h1>
        <p className="text-milk-500 dark:text-milk-500">
          用可愛公仔記錄每一天的生活點滴
        </p>
      </div>

      {/* 搜尋列 */}
      <div className="max-w-xl mx-auto mb-8">
        <SearchBar posts={allPosts} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 文章列表 */}
        <div className="lg:col-span-2 space-y-6">
          {posts.length === 0 ? (
            <div className="card-milk p-8 text-center">
              <p className="text-milk-500 dark:text-milk-500 text-lg">
                📝 還沒有文章，快來寫第一篇吧！
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                {posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
              />
            </>
          )}
        </div>

        {/* 側邊欄 */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </div>
      </div>

      {/* 底部裝飾 */}
      <div className="mt-16 text-center">
        <div className="flex justify-center gap-3 text-xl">
          <span className="animate-note-float" style={{ animationDelay: "0s" }}>🎵</span>
          <span className="animate-note-float" style={{ animationDelay: "1.5s" }}>🍃</span>
          <span className="animate-note-float" style={{ animationDelay: "3s" }}>✨</span>
        </div>
        <p className="text-xs text-milk-400 dark:text-milk-600 mt-3">
          感謝你的到訪，願每一天都充滿溫暖與美好
        </p>
      </div>
    </div>
  );
}
