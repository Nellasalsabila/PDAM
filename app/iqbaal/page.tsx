import Image from "next/image";
import Link from "next/link";

export default function ProfileHero() {
  return (
    <section className="min-h-screen bg-[#f9fafb] flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-6xl md:text-7xl font-extrabold text-blue-600 mb-6">
            Hello!
          </h1>

          <p className="text-gray-600 max-w-md leading-relaxed mb-8">
            I'm Iqbaal Ramadhan, juga dikenal dengan mononim BAALE (lahir 28
            Desember 1999) adalah pemeran, penyanyi, dan produser berkebangsaan
            Indonesia. Iqbaal mulai berkarier sebagai pemeran dengan berperan
            sebagai Trapani di drama musikal Laskar Pelangi pada tahun 2010
            hingga 2011. Kemudian, ia menjadi anggota grup idola CJR pada 2011
            hingga 2017. Sebagai pemeran, Iqbaal dikenal melalui perannya
            sebagai Dilan dalam tiga entri pertama dari seri film Dilan.
          </p>

          <button className="flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-black font-medium px-6 py-3 rounded-full shadow-md cursor-pointer ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>

            <Link href="https://www.instagram.com/jhannell_/">
              Get to know me
            </Link>
          </button>
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-3xl shadow-xl p-6 w-80">
            <div className="w-full h-80 rounded-2xl overflow-hidden mb-4">
              <Image
                src="/iqbal.jpg"
                alt="Profile"
                width={400}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>

            <h3 className="text-xl font-bold">Iqbaal Ramadhan </h3>
            <p className="text-sm text-gray-500 mb-4">my husband</p>
          </div>
        </div>
      </div>
    </section>
  )
}
