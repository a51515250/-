"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-milk-50/90 dark:bg-milk-950/90 backdrop-blur-sm border-b border-milk-200 dark:border-milk-800">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link 
          href="/" 
          className="text-xl font-bold text-milk-800 dark:text-milk-200 hover:text-milk-600 dark:hover:text-milk-400 transition-colors"
        >
          🏠 一家三口
        </Link>

        <div className="flex items-center gap-4">
          <Link 
            href="/" 
            className="text-milk-700 dark:text-milk-300 hover:text-milk-500 dark:hover:text-milk-400 transition-colors"
          >
            首頁
          </Link>
          <Link 
            href="/about/" 
            className="text-milk-700 dark:text-milk-300 hover:text-milk-500 dark:hover:text-milk-400 transition-colors"
          >
            關於
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
