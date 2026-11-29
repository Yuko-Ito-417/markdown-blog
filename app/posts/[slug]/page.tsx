import { getPostBySlug } from "@/lib/posts";
import { remark } from "remark";
import html from "remark-html";
import "./article-content.css";
import CommentSection from "./CommentSection";
import Image from "next/image";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return <p>記事が見つかりません。</p>;
  }

  const processedContent = await remark().use(html).process(post.content);

  const contentHtml = processedContent.toString();

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="article-title">{post.title}</h1>
      <Image
        src={post.thumbnail}
        alt={post.title}
        width={500}
        height={333}
        loading="eager"
        className="mx-auto max-w-full"
        style={{ height: "auto" }}
      />
      <p className="article-date">{post.date}</p>
      <div className="article-tags">
        {post.tags.map((tag: string) => (
          <span key={tag} className="article-tag">
            {tag}
          </span>
        ))}
      </div>

      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
      <CommentSection slug={post.slug} initialComments={post.comments} />
    </main>
  );
}
