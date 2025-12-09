import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        CPRG 306: Web Development 2 - Assignments
      </h1>
      <ul className="space-y-4 text-xl">
        <li>
          <Link href="/week-2" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 2 - Student Info
          </Link>
        </li>
        <li>
          <Link href="/week-3" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 3 - Shopping List (Static)
          </Link>
        </li>
        <li>
          <Link href="/week-4" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 4 - New Item (Quantity)
          </Link>
        </li>
        <li>
          <Link href="/week-5" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 5 - New Item (Full Form)
          </Link>
        </li>
        <li>
          <Link href="/week-6" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 6 - Shopping List (Sortable)
          </Link>
        </li>
        <li>
          <Link href="/week-7" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 7 - Shopping List (Add Items)
          </Link>
        </li>
        <li>
          <Link href="/week-8" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 8 - Shopping List (Meal Ideas)
          </Link>
        </li>
        <li>
          <Link href="/week-9" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 9 - Shopping List (Authentication)
          </Link>
        </li>
        <li>
          <Link href="/week-10" className="text-blue-400 hover:text-blue-300 hover:underline">
            Week 10 - Shopping List (Database)
          </Link>
        </li>
      </ul>
    </main>
  );
}
