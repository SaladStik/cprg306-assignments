import Link from "next/link";

export default function StudentInfo() {
  return (
    <div className="bg-slate-800 p-6 rounded-lg">
      <p className="text-xl mb-2">Nick</p>
      <Link
        href="https://github.com/Nick"
        target="_blank"
        className="text-blue-400 hover:text-blue-300 hover:underline"
      >
        GitHub Profile
      </Link>
    </div>
  );
}
