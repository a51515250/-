import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  coverImage?: string;
  audioUrl?: string;
  content: string;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(postsDirectory);
  const allPosts = fileNames
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx?$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || "無標題",
        date: data.date || new Date().toISOString().split("T")[0],
        category: data.category || "生活隨筆",
        excerpt: data.excerpt || "",
        coverImage: data.coverImage || "",
        audioUrl: data.audioUrl || "",
        content,
      };
    });

  return allPosts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  const allPosts = getAllPosts();
  return allPosts.find((post) => post.slug === slug) || null;
}

export function getPostsByCategory(category: string): Post[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.category === category);
}

export function getAllCategories(): { name: string; count: number; icon: string }[] {
  const allPosts = getAllPosts();
  const categoryMap = new Map<string, { count: number; icon: string }>();

  const iconMap: Record<string, string> = {
    "生活隨筆": "📝",
    "美食地圖": "🍜",
    "風景散步": "🌿",
    "音樂創作": "🎵",
    "公仔日常": "🧸",
  };

  allPosts.forEach((post) => {
    const current = categoryMap.get(post.category) || { count: 0, icon: iconMap[post.category] || "📌" };
    categoryMap.set(post.category, { count: current.count + 1, icon: current.icon });
  });

  return Array.from(categoryMap.entries()).map(([name, data]) => ({
    name,
    count: data.count,
    icon: data.icon,
  }));
}

export function getAdjacentPosts(slug: string): { prev: Post | null; next: Post | null } {
  const allPosts = getAllPosts();
  const index = allPosts.findIndex((post) => post.slug === slug);

  return {
    prev: index < allPosts.length - 1 ? allPosts[index + 1] : null,
    next: index > 0 ? allPosts[index - 1] : null,
  };
}
