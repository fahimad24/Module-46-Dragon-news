import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Welcome to Dragon News!</h1>
      <p className="text-lg text-gray-600 mb-8">
        Your source for the latest news and updates.
      </p>
      <Image
        src="/dragon-news-logo.png"
        alt="Dragon News Logo"
        width={200}
        height={200}
        className="mb-8"
      />
      <a
        href="/news"
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300"
      >
        View Latest News
      </a>
    </div>
  );
}
