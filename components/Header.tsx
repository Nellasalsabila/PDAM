import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-6">
        <button className="text-sm opacity-70 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            className="size-4 inline-block mr-1"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18"
            />
          </svg>
          <Link
                href="/login"
                className="text-black hover:underline cursor-pointer"
              >
                Back
              </Link>
        </button>

        <nav className="flex gap-8 text-sm font-medium cursor-pointer">
          <span className="border-b-2 border-black pb-1">Dashboard</span>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" />
          <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white" />
          <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-white" />
        </div>
        <span className="text-sm opacity-70">12 members</span>
      </div>
    </header>
  );
}
