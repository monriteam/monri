export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b12] text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold tracking-wide">MONRI</div>
          <nav className="flex gap-6 text-sm text-white/70">
            <a className="hover:text-white" href="#">Каталог</a>
            <a className="hover:text-white" href="#">Популярне</a>
            <a className="hover:text-white" href="#">Вхід</a>
          </nav>
        </div>

        <div className="mt-20 max-w-2xl">
          <h1 className="text-5xl font-bold leading-tight">
            МОНРІ — бібліотека манхв, маньхв та романів
          </h1>

          <p className="mt-6 text-lg text-white/70">
            Зберігай, читай, публікуй і відкривай нові історії.
          </p>
        </div>
      </div>
    </main>
  );
}