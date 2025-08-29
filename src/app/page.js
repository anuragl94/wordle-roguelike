import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center justify-center">
        <h1 className="text-4xl">WordRanch</h1>
        <h3>A bulls and cows roguelike</h3>
        <Link href="/game" className="cursor-pointer px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Start</Link>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        
      </footer>
    </div>
  );
}
