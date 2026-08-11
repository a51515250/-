"use client";

import { useEffect } from "react";

interface DisqusCommentsProps {
  slug: string;
  title: string;
}

export default function DisqusComments({ slug, title }: DisqusCommentsProps) {
  useEffect(() => {
    // Disqus 配置
    const disqusConfig = {
      url: typeof window !== "undefined" ? window.location.href : "",
      identifier: slug,
      title: title,
    };

    // 將配置設置到 window 對象
    (window as any).disqus_config = function () {
      this.page.url = disqusConfig.url;
      this.page.identifier = disqusConfig.identifier;
      this.page.title = disqusConfig.title;
    };

    // 載入 Disqus 腳本
    const script = document.createElement("script");
    script.src = "https://yijiiasankou.disqus.com/embed.js";
    script.setAttribute("data-timestamp", String(+new Date()));
    script.async = true;

    const existingScript = document.getElementById("disqus-script");
    if (existingScript) {
      existingScript.remove();
    }
    script.id = "disqus-script";
    document.body.appendChild(script);

    return () => {
      // 清理
      const scriptToRemove = document.getElementById("disqus-script");
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [slug, title]);

  return (
    <div className="mt-10 pt-8 border-t border-milk-200 dark:border-milk-800">
      <h3 className="text-lg font-bold text-milk-800 dark:text-milk-200 mb-4 flex items-center gap-2">
        <span>💬</span>
        <span>留言板</span>
      </h3>
      <p className="text-sm text-milk-500 dark:text-milk-500 mb-4">
        歡迎留下你的想法！不需要登入即可留言。
      </p>
      <div id="disqus_thread" className="min-h-[300px]" />

      {/* Disqus 載入提示 */}
      <noscript>
        <div className="p-4 bg-milk-100 dark:bg-milk-900 rounded-lg text-center text-milk-600 dark:text-milk-400 text-sm">
          請啟用 JavaScript 以查看留言板
        </div>
      </noscript>
    </div>
  );
}
