import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold text-[#15356e]">404 - Page Not Found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-[#17ace4] px-6 py-2.5 font-semibold text-white transition hover:bg-[#15356e]"
      >
        Return Home
      </Link>
    </div>
  );
}
