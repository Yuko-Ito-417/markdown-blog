import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { NextResponse } from "next/server";

const postsDirectory = path.join(process.cwd(), "content");

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;

    // 記事ファイル名として安全な文字だけを許可する
    if (!/^[a-zA-Z0-9_-]+$/.test(slug)) {
      return NextResponse.json(
        { message: "記事の指定が正しくありません。" },
        { status: 400 },
      );
    }

    const filePath = path.join(postsDirectory, `${slug}.md`);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { message: "記事が見つかりません。" },
        { status: 404 },
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "リクエストの形式が正しくありません。" },
        { status: 400 },
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const comment = typeof body.comment === "string" ? body.comment.trim() : "";

    if (!name || !comment) {
      return NextResponse.json(
        { message: "名前とコメントを入力してください。" },
        { status: 400 },
      );
    }

    if (name.length > 30 || comment.length > 500) {
      return NextResponse.json(
        { message: "名前は30文字以内、コメントは500文字以内です。" },
        { status: 400 },
      );
    }

    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);

    const comments = Array.isArray(data.comments) ? data.comments : [];

    comments.push({
      name,
      text: comment,
      date: new Date().toISOString(),
    });

    const updatedContents = matter.stringify(content, {
      ...data,
      comments,
    });

    fs.writeFileSync(filePath, updatedContents, "utf8");

    return NextResponse.json(
      { message: "コメントを投稿しました。" },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { message: "コメントの保存に失敗しました。" },
      { status: 500 },
    );
  }
}
