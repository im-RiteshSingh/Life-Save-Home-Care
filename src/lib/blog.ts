
import { supabase } from "@/lib/supabase";
import { posts as staticPosts, type Post } from "@/data/blog";
type BlogPostWithSeo = Post & {
  meta_title?: string | null;
  meta_description?: string | null;
};


export async function getBlogPosts(): Promise<BlogPostWithSeo[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("slug, title, description, date, image, sections, related, meta_title, meta_description")
    .eq("is_published", true)
    .order("date", { ascending: false });

  if (error) {
    console.error("Could not load published blogs:", error);
    return staticPosts;
  }

  const mergedPosts = new Map<string, BlogPostWithSeo>();

  // Keep all existing website blogs.
  for (const post of staticPosts) {
    mergedPosts.set(post.slug, post);
  }

  // Add published Supabase blogs.
  // If a database post has the same slug, it updates that post's content.
 for (const post of (data ?? []) as BlogPostWithSeo[]) {
  mergedPosts.set(post.slug, post);
}

  return Array.from(mergedPosts.values()).sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
