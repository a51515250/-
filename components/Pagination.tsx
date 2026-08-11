interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath?: string;
}

export default function Pagination({ currentPage, totalPages, basePath = "/" }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {/* 上一頁 */}
      {currentPage > 1 && (
        <a
          href={currentPage === 2 ? basePath : `${basePath}page/${currentPage - 1}/`}
          className="px-3 py-2 rounded-lg bg-milk-200 dark:bg-milk-800 text-milk-700 dark:text-milk-300 hover:bg-milk-300 dark:hover:bg-milk-700 transition-colors text-sm"
        >
          ← 上一頁
        </a>
      )}

      {/* 頁碼 */}
      {pages.map((page) => (
        <a
          key={page}
          href={page === 1 ? basePath : `${basePath}page/${page}/`}
          className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm transition-colors ${
            page === currentPage
              ? "bg-milk-500 text-white"
              : "bg-milk-200 dark:bg-milk-800 text-milk-700 dark:text-milk-300 hover:bg-milk-300 dark:hover:bg-milk-700"
          }`}
        >
          {page}
        </a>
      ))}

      {/* 下一頁 */}
      {currentPage < totalPages && (
        <a
          href={`${basePath}page/${currentPage + 1}/`}
          className="px-3 py-2 rounded-lg bg-milk-200 dark:bg-milk-800 text-milk-700 dark:text-milk-300 hover:bg-milk-300 dark:hover:bg-milk-700 transition-colors text-sm"
        >
          下一頁 →
        </a>
      )}
    </div>
  );
}
