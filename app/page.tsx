import { getPosts } from "@/lib/posts";
import PostList from "./components/PostList";

export default function Home() {
  const posts = getPosts();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 text-2xl">記事一覧</h1>
      <PostList posts={posts} />
    </main>
  );
}
