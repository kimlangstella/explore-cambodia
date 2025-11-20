type Blog = {
  title: string;
  excerpt: string;
  image: string;
  slug: string; // for linking to detail page later
};

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div className="bg-blue-50 rounded-lg shadow hover:shadow-md overflow-hidden">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-bold text-blue-800 mb-2">{blog.title}</h3>
        <p className="text-blue-700 text-sm mb-4">{blog.excerpt}</p>
        <a
          href={`/blog/${blog.slug}`}
          className="text-blue-600 font-semibold hover:underline"
        >
          Read More →
        </a>
      </div>
    </div>
  );
}
