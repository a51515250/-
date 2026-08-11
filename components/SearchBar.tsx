"use client";

import { useState } from "react";
import { Post } from "@/lib/posts";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface SearchBarProps {
  posts: Post[];
}

export default function SearchBar({ posts }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Post[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.trim().length === 0) {
      setResults([]);
      return;
    }

    const filtered = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(value.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(value.toLowerCase()) ||
        post.category.toLowerCase().includes(value.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div className="relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="搜尋文章..."
          className="w-full px-4 py-2.5 pl-10 rounded-xl bg-milk-50 dark:bg-milk-900 border border-milk-200 dark:border-milk-800 text-milk-800 dark:text-milk-200 placeholder-milk-400 dark:placeholder-milk-600 focus:outline-none focus:ring-2 focus:ring-milk-500/50 transition-all"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-milk-400">🔍</span>
      </div>

      {/* 搜尋結果下拉 */}
      {isOpen && (query.trim().length > 0 || results.length > 0) && (
        <>
          <div 
            className="fixed inset-0 z-30" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-2 bg-milk-50 dark:bg-milk-900 border border-milk-200 dark:border-milk-800 rounded-xl shadow-xl z-40 max-h-80 overflow-y-auto">
            {results.length === 0 ? (
              <div className="p-4 text-center text-milk-500 dark:text-milk-500 text-sm">
                找不到符合「{query}」的文章
              </div>
            ) : (
              <ul className="py-2">
                {results.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/posts/${post.slug}/`}
                      onClick={() => {
                        setIsOpen(false);
                        setQuery("");
                        setResults([]);
                      }}
                      className="block px-4 py-3 hover:bg-milk-200 dark:hover:bg-milk-800 transition-colors"
                    >
                      <div className="text-sm font-medium text-milk-800 dark:text-milk-200">
                        {post.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-milk-500">{post.category}</span>
                        <span className="text-xs text-milk-400">{formatDate(post.date)}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
