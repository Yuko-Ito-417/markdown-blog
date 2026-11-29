"use client";

import { useState, type SyntheticEvent } from "react";

type Comment = {
  name: string;
  text: string;
  date: string;
};

type Props = {
  slug: string;
  initialComments: Comment[];
};

export default function CommentSection({ slug, initialComments }: Props) {
  const [comments, setComments] = useState(initialComments);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!name.trim() || !comment.trim()) {
      setMessage("名前とコメントを入力してください。");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `/api/posts/${encodeURIComponent(slug)}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            comment: comment.trim(),
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message ?? "投稿に失敗しました。");
        return;
      }

      setComments((previous) => [
        ...previous,
        {
          name: name.trim(),
          text: comment.trim(),
          date: new Date().toISOString(),
        },
      ]);

      setComment("");
      setMessage("コメントを投稿しました！");
    } catch {
      setMessage("通信に失敗しました。もう一度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-700">
      <h2 className="mb-6 text-2xl font-semibold">コメント</h2>

      {comments.length === 0 ? (
        <p className="mb-6 text-gray-600 dark:text-gray-300">
          まだコメントはありません。
        </p>
      ) : (
        <ul className="mb-8 space-y-4">
          {comments.map((item, index) => (
            <li
              key={`${item.date}-${index}`}
              className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
            >
              <p className="font-semibold">{item.name}</p>
              <p className="my-2 whitespace-pre-wrap break-words">
                {item.text}
              </p>
              <time className="text-sm text-gray-500">
                {new Date(item.date).toLocaleString("ja-JP")}
              </time>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="comment-name" className="mb-1 block">
            名前（30文字以内）
          </label>
          <input
            id="comment-name"
            type="text"
            maxLength={30}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            required
          />
        </div>

        <div>
          <label htmlFor="comment-text" className="mb-1 block">
            コメント（500文字以内）
          </label>
          <textarea
            id="comment-text"
            maxLength={500}
            rows={4}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "投稿中..." : "コメントを投稿"}
        </button>

        {message && (
          <p role="status" aria-live="polite">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
