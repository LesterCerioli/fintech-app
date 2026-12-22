import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
      <main className="flex flex-col items-center justify-center gap-8 w-full max-w-4xl">
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={100}
          className="invert dark:invert"
        />
        <h1 className="text-3xl font-bold mb-6">Fintech Platform</h1>
        <p className="text-lg text-zinc-200 max-w-2xl text-center">
          Manage your finances with AI-powered insights and seamless digital banking
        </p>
        <div className="flex gap-4">
          <a
            href="/dashboard"
            className="bg-white/10 px-8 py-3 rounded-full text-white font-medium transition-colors hover:bg-white/20"
          >
            Dashboard
          </a>
          <a
            href="/login"
            className="bg-white/10 px-8 py-3 rounded-full text-white font-medium transition-colors hover:bg-white/20"
          >
            Login
          </a>
        </div>
      </main>
    </div>
  );
}