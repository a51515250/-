"use client";

import { useState, useEffect } from "react";

const dialogues = [
  "嗨！歡迎來到一家三口 👋",
  "今天吃了什麼好吃的？🍜",
  "要聽聽我的新歌嗎？🎵",
  "記得開深色模式護眼喔～🌙",
  "出去走走，風景很美喔！🌿",
  "公仔日常更新啦，快來看！🧸",
  "謝謝你來看我們的部落格 💕",
  "今天也是美好的一天 ☀️",
];

export default function Mascot() {
  const [showBubble, setShowBubble] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    const randomText = dialogues[Math.floor(Math.random() * dialogues.length)];
    setCurrentText(randomText);
    setShowBubble(true);

    // 3秒後自動消失
    setTimeout(() => {
      setShowBubble(false);
    }, 3000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* 對話泡泡 */}
      {showBubble && (
        <div className="mb-3 px-4 py-3 bg-milk-50 dark:bg-milk-800 border border-milk-300 dark:border-milk-700 rounded-2xl rounded-br-sm shadow-lg max-w-[200px] animate-float">
          <p className="text-milk-800 dark:text-milk-200 text-sm leading-relaxed">
            {currentText}
          </p>
        </div>
      )}

      {/* 公仔本體 */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group"
        aria-label="跟公仔打招呼"
      >
        {/* 光暈效果 */}
        <div className="absolute inset-0 bg-milk-500/20 rounded-full blur-xl group-hover:bg-milk-500/30 transition-all" />

        {/* 公仔 SVG */}
        <div className={`relative w-20 h-24 transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}>
          <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-lg">
            {/* 身體 */}
            <ellipse cx="50" cy="95" rx="25" ry="20" fill="#C8956C" />

            {/* 頭 */}
            <circle cx="50" cy="50" r="30" fill="#F5D0C5" />

            {/* 頭髮 */}
            <path d="M20 45 Q20 15 50 15 Q80 15 80 45 Q80 35 70 30 Q50 25 30 30 Q20 35 20 45" fill="#3D3225" />

            {/* 眼睛 */}
            <circle cx="40" cy="50" r="4" fill="#3D3225" />
            <circle cx="60" cy="50" r="4" fill="#3D3225" />

            {/* 眼鏡 */}
            <rect x="32" y="44" width="14" height="10" rx="3" fill="none" stroke="#5C4A3A" strokeWidth="1.5" />
            <rect x="54" y="44" width="14" height="10" rx="3" fill="none" stroke="#5C4A3A" strokeWidth="1.5" />
            <line x1="46" y1="49" x2="54" y2="49" stroke="#5C4A3A" strokeWidth="1.5" />

            {/* 嘴巴 */}
            <path d="M42 62 Q50 68 58 62" fill="none" stroke="#C8956C" strokeWidth="2" strokeLinecap="round" />

            {/* 臉頰紅暈 */}
            <circle cx="32" cy="58" r="4" fill="#FFB6C1" opacity="0.5" />
            <circle cx="68" cy="58" r="4" fill="#FFB6C1" opacity="0.5" />

            {/* 手 - 揮手動畫 */}
            <g className={isHovered ? "animate-wave" : ""} style={{ transformOrigin: "75px 75px" }}>
              <ellipse cx="75" cy="75" rx="6" ry="10" fill="#F5D0C5" />
            </g>

            {/* 另一隻手 */}
            <ellipse cx="25" cy="75" rx="6" ry="10" fill="#F5D0C5" />

            {/* 腳 */}
            <ellipse cx="40" cy="112" rx="8" ry="5" fill="#3D3225" />
            <ellipse cx="60" cy="112" rx="8" ry="5" fill="#3D3225" />
          </svg>
        </div>

        {/* 提示文字 */}
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-milk-600 dark:text-milk-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          點我打招呼！
        </span>
      </button>
    </div>
  );
}
