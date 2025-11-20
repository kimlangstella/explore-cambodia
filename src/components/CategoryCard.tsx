// components/CategoryCard.tsx
import Link from "next/link";

export default function CategoryCard({ type }: { type: string }) {
  return (
    <Link href={`/category/${type}`}>
      <div className="bg-blue-100 p-6 rounded-lg shadow text-center hover:bg-blue-200 cursor-pointer transition">
        <h3 className="text-lg font-semibold capitalize">{type}</h3>
      </div>
    </Link>
  );
}
