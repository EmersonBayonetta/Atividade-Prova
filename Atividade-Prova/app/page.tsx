import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#f4efe2_0%,#ebe4d4_30%,#d7d1c3_100%)] px-6 py-12 text-zinc-900">
      <main className="mx-auto flex max-w-5xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white/90 p-8 shadow-sm backdrop-blur md:p-12">
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-amber-700">
            Projeto Next
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Pagina inicial com rotas para o formulario e a pagina sobre
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600">
            Este projeto agora tem uma tela inicial simples para navegar entre
            as duas paginas criadas no App Router.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/form"
              className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Abrir formulario
            </Link>
            <Link
              href="/sobre"
              className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold transition hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
            >
              Ler sobre
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
