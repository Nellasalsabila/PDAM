import Link from "next/link";

export default function Sidebar() {
  const menu = [
    {
      name: "lorem",
      active: true,
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="4" width="12" height="11" rx="2" />
          <line x1="3" y1="8" x2="15" y2="8" />
          <line x1="7" y1="2" x2="7" y2="6" />
          <line x1="11" y1="2" x2="11" y2="6" />
        </svg>
      ),
    },
    {
      name: "ipsum",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="4" y1="14" x2="4" y2="9" />
          <line x1="9" y1="14" x2="9" y2="6" />
          <line x1="14" y1="14" x2="14" y2="3" />
        </svg>
      ),
    },
    {
      name: "dolor",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      name: "sit amet",
      icon: (
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="9" cy="9" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-1.42 1.42-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 .6h-2a1.65 1.65 0 0 0-1-.6 1.65 1.65 0 0 0-1.82.33l-.06.06-1.42-1.42.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.6-1v-2a1.65 1.65 0 0 0 .6-1A1.65 1.65 0 0 0 4.27 9.18l-.06-.06L5.63 7.7l.06.06A1.65 1.65 0 0 0 9 4.6c.18-.36.3-.75.3-1.17h2c0 .42.12.81.3 1.17a1.65 1.65 0 0 0 3.11.33l.06-.06 1.42 1.42-.06.06A1.65 1.65 0 0 0 15.4 9c.36.18.75.3 1.17.3v2c-.42 0-.81.12-1.17.3z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-64 min-h-screen bg-[#9AA6B2] px-8 py-10 flex flex-col rounded-r-[4rem]">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full border-4 border-black overflow-hidden bg-white">
            <img
              src="/iqbal.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="mt-2 text-lg text-white font-bold cursor-pointer">
            <Link
                href="/iqbaal">
                Hi, Iqbal
              </Link>

          </span>
        </div>

        <nav className="space-y-3 mt-2">
          {menu.map((item) => (
            <div
              key={item.name}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl text-sm cursor-pointer
                ${
                  item.active
                    ? "bg-white shadow-sm font-medium"
                    : "text-gray-600 hover:bg-white/60"
                }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </div>
          ))}
        </nav>
     
      <div className="mt-auto flex items-center gap-2 px-6 py-2 text-sm text-white border-2 border-white rounded-xl cursor-pointer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25"
          />
        </svg>
        <span>Log out</span>
      </div>
    </div>
  );
}
