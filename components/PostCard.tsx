import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import { formatDate } from "@/lib/utils";
import { Post } from "@/lib/posts";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="card-milk p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-3">
        <CategoryBadge category={post.category} />
        <time className="text-xs text-milk-500 dark:text-milk-500 shrink-0">
          {formatDate(post.date)}
        </time>
      </div>

      <Link href={`/posts/${post.slug}/`} className="block group">
        <h2 className="text-lg font-bold text-milk-900 dark:text-milk-100 mb-2 group-hover:text-milk-600 dark:group-hover:text-milk-400 transition-colors">
          {post.title}
        </h2>

        {post.excerpt && (
          <p className="text-milk-600 dark:text-milk-400 text-sm leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
        )}
      </Link>

      {post.coverImage && (
        <Link href={`/posts/${post.slug}/`} className="block mt-3">
          <img 
            src={post.coverImage} 
            alt={post.title}
            className="w-full h-48 object-cover rounded-lg hover:opacity-90 transition-opacity"
          />
        </Link>
      )}

      {post.audioUrl && (
        <div className="mt-3 flex items-center gap-2 text-xs text-milk-500">
          <span>🎵</span>
          <span>附音檔</span>
        </div>
      )}
    </article>
  );
}
