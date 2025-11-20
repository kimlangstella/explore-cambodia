import { places } from "@/src/data/places.";
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, AwaitedReactNode, Key } from "react";

export default function CategoryPage({ params }: { params: { type: string } }) {
  const category = params.type;
  const list = places[category] || [];

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Places in {category}</h1>
      <div className="grid grid-cols-1 gap-4">
        {list.map((place: { name: string | number | bigint | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<AwaitedReactNode> | null | undefined; description: string | number | bigint | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<AwaitedReactNode> | null | undefined; location: string | number | bigint | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<AwaitedReactNode> | null | undefined; }, i: Key | null | undefined) => (
          <div key={i} className="border p-4 rounded shadow">
            <h2 className="text-xl font-bold">{place.name}</h2>
            <p>{place.description}</p>
            <p className="text-sm text-gray-500">{place.location}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
