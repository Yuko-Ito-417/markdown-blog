import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-700 px-6 py-5">
      <Link
        href="/"
        className="text-3xl font-bold tracking-wide transition-opacity hover:opacity-60"
      >
        幻想諸国案内
      </Link>
    </header>
  );
}
