export default function BookCard({ title, author, description, color }) {
  return (
    <div
      className={`p-6 m-4 w-80 rounded-lg shadow-lg transform transition-transform hover:scale-105 ${color}`}
    >
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      <h3 className="text-gray-700 italic mt-1">{author}</h3>
      <p className="mt-3 text-gray-800">{description}</p>
    </div>
  );
}

