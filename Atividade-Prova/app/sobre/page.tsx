import Link from "next/link";

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f5f1e8_0%,#fffaf3_45%,#ffffff_100%)] px-6 py-12 text-zinc-900">
      <main className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="rounded-3xl bg-white/90 p-8 shadow-sm backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-700">
            Sobre
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Casa Aurora
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-700">
            A Casa Aurora e uma marca ficticia criada para este projeto. Ela
            nasceu com a ideia de transformar espacos simples em ambientes
            acolhedores, criativos e cheios de personalidade.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="text-xl font-semibold">Nossa historia</h2>
            <p className="mt-3 leading-7 text-zinc-600">
              Fundada em 2021 por tres amigos apaixonados por design e
              arquitetura, a Casa Aurora comecou como um pequeno estudio de
              interiores e virou uma referencia local em projetos residenciais.
            </p>
          </article>

          <article className="rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="text-xl font-semibold">Missao</h2>
            <p className="mt-3 leading-7 text-zinc-600">
              Criar ambientes funcionais e bonitos, respeitando a rotina, o
              estilo e o orcamento de cada cliente. Nosso foco e unir conforto,
              praticidade e identidade visual.
            </p>
          </article>

          <article className="rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="text-xl font-semibold">Valores</h2>
            <p className="mt-3 leading-7 text-zinc-600">
              Trabalhamos com escuta ativa, cuidado com os detalhes e uma
              relacao proxima com cada pessoa atendida. Para nos, cada projeto
              deve contar uma historia unica.
            </p>
          </article>
        </section>

        <section className="rounded-3xl bg-zinc-900 p-8 text-white shadow-sm">
          <h2 className="text-2xl font-semibold">O que fazemos</h2>
          <p className="mt-4 max-w-3xl leading-8 text-zinc-300">
            Desenvolvemos conceitos de decoracao, consultorias de renovacao e
            curadoria de moveis e iluminacao. Mesmo sendo uma empresa
            ficticia, o texto foi pensado para parecer um sobre nos realista
            e pronto para apresentacao.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition hover:bg-white hover:text-zinc-900"
            >
              Voltar ao inicio
            </Link>
            <Link
              href="/form"
              className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-amber-300"
            >
              Ir para o formulario
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
