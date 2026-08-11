import Link from "next/link";
import SafeImage from "@/components/SafeImage";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* 頁首裝飾 */}
      <div className="text-center mb-10">
        <div className="flex justify-center gap-2 text-3xl mb-4">
          <span className="animate-float">👨‍👩‍👧</span>
          <span className="animate-float" style={{ animationDelay: "0.3s" }}>🏠</span>
          <span className="animate-float" style={{ animationDelay: "0.6s" }}>💕</span>
        </div>
        <h1 className="text-3xl font-bold text-milk-900 dark:text-milk-100 mb-2">
          關於我們
        </h1>
        <p className="text-milk-500 dark:text-milk-500">
          一家三口的溫馨故事
        </p>
      </div>

      <div className="card-milk p-8 space-y-6">
        {/* 公仔合照 */}
        <div className="flex justify-center">
          <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-milk-300 dark:border-milk-700 bg-milk-200 dark:bg-milk-800">
            <img 
              src="/images/couple.png" 
              alt="一家三口"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center text-6xl">👨‍👩‍👧</div>';
              }}
            />
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-xl font-bold text-milk-800 dark:text-milk-200 mb-2">
            一家三口
          </h2>
          <p className="text-milk-500 dark:text-milk-500 text-sm">
            用可愛公仔記錄每一天
          </p>
        </div>

        <div className="space-y-4 text-milk-700 dark:text-milk-300 leading-relaxed">
          <p>
            這裡是一家三口的生活部落格，我們用 Q 版公仔的方式記錄生活中的點點滴滴。
          </p>
          <p>
            在這裡你會看到我們分享：
          </p>
          <ul className="space-y-2 pl-4">
            <li className="flex items-center gap-2">
              <span>📝</span>
              <span>生活隨筆 — 日常的小確幸與感動</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🍜</span>
              <span>美食地圖 — 發掘好吃的美食與食譜</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🌿</span>
              <span>風景散步 — 走過的每一處美好風景</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🎵</span>
              <span>音樂創作 — 我們的原創歌曲與音樂分享</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🧸</span>
              <span>公仔日常 — Q 版公仔的有趣故事</span>
            </li>
          </ul>
          <p>
            感謝你的到訪，希望這裡的內容能為你帶來一點溫暖與快樂。
          </p>
          <p>
            如果你喜歡我們的文章，歡迎留言交流，我們會很開心看到你的回應！
          </p>
        </div>

        {/* 裝飾 */}
        <div className="flex justify-center gap-3 pt-4">
          <span className="animate-float text-xl">🌸</span>
          <span className="animate-float text-xl" style={{ animationDelay: "0.5s" }}>✨</span>
          <span className="animate-float text-xl" style={{ animationDelay: "1s" }}>🌸</span>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-milk-600 dark:text-milk-400 hover:text-milk-500 dark:hover:text-milk-300 transition-colors"
        >
          <span>←</span>
          <span>回到首頁</span>
        </Link>
      </div>
    </div>
  );
}
