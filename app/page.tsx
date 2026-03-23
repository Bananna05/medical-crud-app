import Image from "next/image";
import Link from "next/link"; // We'll add this to help you navigate

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      {/* --- FIX FOR THE IMAGE WARNING START --- */}
      <div className="relative w-[180px] h-[37px] mb-10">
        <Image
          src="/vercel.svg"
          alt="Vercel Logo"
          fill // This makes it fill the 180x37 div
          priority // Loads it faster as it's the main logo
          className="object-contain" // Keeps the logo from stretching
        />
      </div>
      {/* --- FIX FOR THE IMAGE WARNING END --- */}

      <h1 className="text-4xl font-bold mb-8 text-blue-600">
        Medical CRUD Dashboard
      </h1>

      <div className="flex gap-4">
        <Link href="/medicaltests" className="bg-blue-500 text-white px-4 py-2 rounded">
          View Medical Tests
        </Link>
        <Link href="/uom" className="bg-gray-200 px-4 py-2 rounded">
          Units of Measure
        </Link>
      </div>
    </main>
  );
}