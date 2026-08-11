# 🏠 一家三口 — 個人部落格

這是一個用 **Next.js + Tailwind CSS** 打造的溫馨個人部落格，主題為「一家三口」，風格走木質奶茶色系，搭配可愛互動公仔。

---

## ✨ 功能特色

| 功能 | 說明 |
|------|------|
| 📝 **文章系統** | 用 Markdown/MDX 寫文章，支援封面圖、分類、摘要 |
| 🔍 **前端搜尋** | 即時搜尋文章標題、內容、分類 |
| 🏷️ **文章分類** | 5 個預設分類，可自由新增 |
| 📄 **分頁功能** | 首頁文章自動分頁 |
| 🌙 **深色模式** | 自動跟隨系統主題，可手動切換 |
| 🎵 **音檔播放** | 文章可嵌入自訂奶茶色系音樂播放器 |
| 💬 **留言板** | 整合 Disqus，讀者免登入即可留言 |
| 🧸 **互動公仔** | 右下角可愛公仔，點擊隨機對話，滑鼠移過會揮手 |
| 📱 **響應式設計** | 手機、平板、電腦都能完美顯示 |

---

## 🗂️ 專案結構

```
yijiiasankou-blog/
├── app/                    # Next.js App Router 頁面
│   ├── page.tsx            # 首頁
│   ├── layout.tsx          # 全域布局（導覽列、公仔、主題）
│   ├── globals.css         # 全域樣式（字體、顏色、動畫）
│   ├── about/
│   │   └── page.tsx        # 關於我們頁面
│   ├── posts/[slug]/
│   │   └── page.tsx        # 文章詳情頁
│   └── categories/[category]/
│       └── page.tsx        # 分類頁面
├── components/             # React 元件
│   ├── Navbar.tsx          # 頂部導覽列
│   ├── Sidebar.tsx         # 側邊欄（分類、最新文章、公仔檔案）
│   ├── PostCard.tsx        # 文章卡片
│   ├── SearchBar.tsx       # 搜尋列
│   ├── Pagination.tsx      # 分頁按鈕
│   ├── CategoryBadge.tsx   # 分類標籤
│   ├── AudioPlayer.tsx     # 音檔播放器
│   ├── DisqusComments.tsx  # Disqus 留言板
│   ├── Mascot.tsx          # 互動公仔
│   └── ThemeToggle.tsx     # 深色模式切換
├── lib/                    # 工具函式
│   ├── posts.ts            # 文章資料讀取與處理
│   └── utils.ts            # 通用工具（日期格式化等）
├── content/posts/          # 文章內容（Markdown/MDX 檔案）
├── public/images/          # 靜態圖片
└── package.json            # 專案依賴
```

---

## 🚀 部署教學

### 步驟 1：安裝 Node.js

1. 前往 [nodejs.org](https://nodejs.org)
2. 下載 **LTS 版本**（長期支援版）
3. 安裝完成後，打開終端機（Terminal / 命令提示字元）
4. 輸入以下指令確認安裝成功：
   ```bash
   node -v
   npm -v
   ```
   應該會顯示版本號，例如 `v20.12.0`

### 步驟 2：安裝專案依賴

1. 打開終端機，進入專案資料夾：
   ```bash
   cd yijiiasankou-blog
   ```
2. 安裝所有需要的套件：
   ```bash
   npm install
   ```
   這會自動下載 Next.js、Tailwind CSS 等所有依賴。

### 步驟 3：本地預覽

```bash
npm run dev
```

打開瀏覽器，前往 `http://localhost:3000`，就可以看到你的部落格了！

### 步驟 4：建置靜態網站

```bash
npm run build
```

這會在 `out/` 資料夾生成靜態網站檔案。

### 步驟 5：部署到 Vercel（免費）

**方法一：用 Vercel CLI**
```bash
npm i -g vercel
vercel
```

**方法二：用 GitHub + Vercel（推薦）**
1. 在 GitHub 建立一個新 Repository
2. 把這個專案推上去：
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin https://github.com/你的帳號/你的repo名稱.git
   git push -u origin main
   ```
3. 前往 [vercel.com](https://vercel.com)，用 GitHub 帳號登入
4. 點擊「Add New Project」，選擇你的 repo
5. 框架選擇 **Next.js**，點擊 Deploy
6. 幾分鐘後，你的部落格就上線了！

---

## 📝 如何新增文章

### 1. 建立新檔案

在 `content/posts/` 資料夾中，建立一個新的 `.mdx` 檔案，檔名就是文章的網址（英文比較好）。

例如：`content/posts/my-new-post.mdx`

### 2. 寫入文章內容

```mdx
---
title: "文章標題"
date: "2026-08-10"
category: "生活隨筆"
excerpt: "這是文章的摘要，會顯示在首頁列表中..."
coverImage: "https://圖片網址.jpg"
audioUrl: "https://音檔網址.mp3"
---

這裡寫文章內容，支援 Markdown 語法。

## 標題

- 清單項目
- 清單項目

**粗體文字**

> 引用文字

![圖片說明](https://圖片網址.jpg)
```

### 3. 文章前置資訊說明

| 欄位 | 必填 | 說明 |
|------|------|------|
| `title` | ✅ | 文章標題 |
| `date` | ✅ | 發布日期，格式 `YYYY-MM-DD` |
| `category` | ✅ | 分類名稱，必須是已存在的分類 |
| `excerpt` | ❌ | 摘要，顯示在首頁列表（建議填寫） |
| `coverImage` | ❌ | 封面圖片網址 |
| `audioUrl` | ❌ | 音檔網址，有填就會顯示播放器 |

### 4. 分類列表

目前預設分類：
- 📝 生活隨筆
- 🍜 美食地圖
- 🌿 風景散步
- 🎵 音樂創作
- 🧸 公仔日常

**如何新增分類？**

很簡單！只要在文章的 `category` 欄位寫一個新的分類名稱，網站就會自動建立這個分類。但記得去 `components/CategoryBadge.tsx` 和 `components/Sidebar.tsx` 加上對應的 Emoji 圖標，這樣分類頁面才會有圖標顯示。

---

## 🖼️ 如何上傳圖片

### 方法一：使用 Cloudinary（推薦）

1. 前往 [cloudinary.com](https://cloudinary.com)，註冊免費帳號
2. 上傳你的照片
3. 複製圖片的 URL
4. 貼到文章的 `coverImage` 欄位，或 Markdown 內容中

### 方法二：放在 public 資料夾

1. 把圖片放到 `public/images/` 資料夾
2. 在文章中引用：`/images/你的圖片名稱.png`

---

## 🎵 如何上傳音檔

### 方法一：Cloudinary

跟圖片一樣，上傳到 Cloudinary 後複製 URL，貼到 `audioUrl` 欄位。

### 方法二：SoundCloud

1. 上傳音檔到 SoundCloud
2. 取得嵌入連結
3. 在文章中直接貼上 SoundCloud 嵌入程式碼（需要 MDX 支援）

---

## 💬 如何設定 Disqus 留言板

1. 前往 [disqus.com](https://disqus.com)，註冊帳號
2. 建立一個新網站（Site），網站名稱建議用 `yijiiasankou`
3. 在 `components/DisqusComments.tsx` 中，把這一行：
   ```javascript
   script.src = "https://yijiiasankou.disqus.com/embed.js";
   ```
   改成你的 Disqus 短名稱（shortname）
4. 重新建置並部署

---

## 🧸 如何更換公仔圖片

1. 準備一張 PNG 圖片（透明背景最佳）
2. 放到 `public/images/couple.png`
3. 重新建置部署即可

公仔的互動對話在 `components/Mascot.tsx` 中的 `dialogues` 陣列，你可以自由修改台詞。

---

## 🎨 如何修改顏色主題

顏色定義在 `tailwind.config.ts` 中的 `colors.milk` 區塊。修改後重新建置即可。

---

## 📚 學習資源

如果你想更深入了解這個專案，以下是推薦的學習順序：

1. **HTML/CSS 基礎**：[MDN Web Docs](https://developer.mozilla.org/zh-TW/docs/Web)
2. **Tailwind CSS**：[官方文件](https://tailwindcss.com/docs)
3. **React 基礎**：[React 官方教學](https://react.dev/learn)
4. **Next.js**：[Next.js 官方文件](https://nextjs.org/docs)
5. **Markdown**：[Markdown 語法說明](https://markdown.tw/)

---

## ❓ 常見問題

**Q: 為什麼搜尋功能沒有反應？**
A: 請確認 `content/posts/` 資料夾中有文章檔案，且檔案格式正確。

**Q: 如何修改部落格名稱？**
A: 修改 `app/layout.tsx` 中的 `<title>` 標籤，以及 `components/Sidebar.tsx` 中的名稱。

**Q: 如何修改每頁顯示的文章數量？**
A: 修改 `app/page.tsx` 中的 `POSTS_PER_PAGE` 數值。

**Q: 為什麼 Disqus 留言板顯示不出來？**
A: 請確認你已經正確設定 Disqus shortname，且網站已經上線（本地開發時 Disqus 可能無法正常顯示）。

---

## 📄 授權

這個專案為個人使用而建立，你可以自由修改和擴展。

---

祝你部落格經營愉快！有任何問題歡迎隨時問 Kimi 🧸
