"use client";
import Image from "next/image";

import { useState } from "react";
import Link from "next/link";

type Post = {
  slug: string;
  title: string;
  date: string;
  thumbnail: string;
  tags: string[];
  content: string;
};

type Props = {
  posts: Post[];
};

export default function PostList({ posts }: Props) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const tags = Array.from(new Set(posts.flatMap((post) => post.tags)));

  const query = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesTag = selectedTag === null || post.tags.includes(selectedTag);

    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query);

    return matchesTag && matchesSearch;
  });

  return (
    <>
      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="記事を検索..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400"
        />
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedTag(null)}
          className={`rounded-full border px-4 py-2 text-sm transition-colors ${selectedTag === null
            ? "border-gray-700 bg-gray-800 text-white"
            : "border-gray-300 hover:bg-gray-100 hover:text-gray-900"
            }`}
        >
          すべて
        </button>

        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${selectedTag === tag
              ? "border-gray-700 bg-gray-800 text-white"
              : "border-gray-300 hover:bg-gray-100 hover:text-gray-900"
              }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="overflow-hidden rounded-xl bg-white text-gray-900 shadow-md"
          >
            <div className="p-5">
              <h2 className="mb-3 h-14 text-xl font-bold">
                <Link
                  href={`/posts/${post.slug}`}
                  className="transition-opacity hover:opacity-60"
                >
                  {post.title}
                </Link>
              </h2>

              <div className="relative h-48 w-full">
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="eager"
                  className="object-cover"
                />
              </div>

              <p className="mb-2 text-sm text-gray-500">{post.date}</p>

              <p className="mb-3 text-sm text-gray-600">
                {post.tags.join(" / ")}
              </p>

              <p className="line-clamp-5 text-base leading-7">
                {post.content.slice(0, 100)}
              </p>
            </div>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="py-8 text-center text-gray-500">
          該当する記事がありません。
        </p>
      )}
    </>
  );
}
