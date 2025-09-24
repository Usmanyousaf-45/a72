// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-orange-50 min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-orange-700">Taste of Tradition</h1>
      <p className="mt-4 text-gray-600 max-w-lg">
        Delicious meals crafted with love. Experience authentic flavors like never before.
      </p>
      <a href="/menu" className="mt-6 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
        View Menu
      </a>
    </main>
  );
}
