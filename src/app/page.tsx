export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col justify-center px-6 py-16 sm:px-12">
      <div aria-hidden="true" className="mb-8 h-1 w-12 rounded-full bg-pink-400" />
      <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
        Leonida Tracker
      </h1>
      <p className="mt-5 text-xl text-zinc-200 sm:text-2xl">
        Seu guia de progresso e platina de GTA VI.
      </p>
      <p className="mt-8 text-base text-pink-300">
        Projeto em desenvolvimento.
      </p>
      <footer className="mt-10 border-t border-zinc-800 pt-5 text-sm text-zinc-400">
        Projeto não oficial, sem afiliação com a Rockstar Games.
      </footer>
    </main>
  );
}
