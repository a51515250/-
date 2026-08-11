import { getAllPosts, getPostBySlug, getAdjacentPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import CategoryBadge from "@/components/CategoryBadge";
import AudioPlayer from "@/components/AudioPlayer";
import DisqusComments from "@/components/DisqusComments";
import Link from "next/link";
import { remark } from "remark";
import html from "remark-html";

interface PostPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const { prev, next } = getAdjacentPosts(params.slug);

  // 將 Markdown 轉換為 HTML
  const processedContent = await remark().use(html).process(post.content);
  const contentHtml = processedContent.toString();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* 麵包屑 */}
      <nav className="text-sm text-milk-500 dark:text-milk-500 mb-6">
        <Link href="/" className="hover:text-milk-600 dark:hover:text-milk-400 transition-colors">
          首頁
        </Link>
        <span className="mx-2">/</span>
        <Link 
          href={`/categories/${encodeURIComponent(post.category)}/`}
          className="hover:text-milk-600 dark:hover:text-milk-400 transition-colors"
        >
          {post.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-milk-700 dark:text-milk-300">{post.title}</span>
      </nav>

      {/* 文章標題區 */}
      <header className="mb-8">
        <CategoryBadge category={post.category} size="md" />
        <h1 className="text-2xl font-bold text-milk-900 dark:text-milk-100 mt-3 mb-2">
          {post.title}
        </h1>
        <time className="text-sm text-milk-500 dark:text-milk-500">
          {formatDate(post.date)}
        </time>
      </header>

      {/* 封面圖 */}
      {post.coverImage && (
        <div className="mb-8">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-64 object-cover rounded-xl"
          />
        </div>
      )}

      {/* 音檔播放器 */}
      {post.audioUrl && (
        <AudioPlayer src={post.audioUrl} title={`${post.title} - 原創歌曲`} />
      )}

      {/* 文章內容 */}
      <article
        className="post-content"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      {/* 上一篇 / 下一篇 */}
      <div className="mt-10 pt-8 border-t border-milk-200 dark:border-milk-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prev && (
            <Link
              href={`/posts/${prev.slug}/`}
              className="card-milk p-4 hover:shadow-md transition-shadow group"
            >
              <span className="text-xs text-milk-500 dark:text-milk-500 block mb-1">
                ← 上一篇
              </span>
              <span className="text-sm font-medium text-milk-800 dark:text-milk-200 group-hover:text-milk-600 dark:group-hover:text-milk-400 transition-colors line-clamp-2">
                {prev.title}
              </span>
            </Link>
          )}
          {next && (
            <Link
              href={`/posts/${next.slug}/`}
              className={`card-milk p-4 hover:shadow-md transition-shadow group ${!prev ? "sm:col-start-2" : ""}`}
            >
              <span className="text-xs text-milk-500 dark:text-milk-500 block mb-1 text-right">
                下一篇 →
              </span>
              <span className="text-sm font-medium text-milk-800 dark:text-milk-200 group-hover:text-milk-600 dark:group-hover:text-milk-400 transition-colors line-clamp-2 text-right">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* 留言板 */}
      <DisqusComments slug={post.slug} title={post.title} />
    </div>
  );
}
