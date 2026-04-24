"use client";

import Link from "next/link";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  formSchema,
  type SimpleFormValues,
} from "@/app/form/schema/schema";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none transition focus:border-zinc-900 focus:bg-white";

export default function FormPage() {
  const [submittedData, setSubmittedData] = useState<SimpleFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SimpleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      idade: "",
      endereco: "",
    },
  });

  function onSubmit(data: SimpleFormValues) {
    setSubmittedData(data);
    reset();
  }

  return (
    <div className="min-h-screen bg-zinc-100 px-6 py-12 text-zinc-900">
      <main className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-4 rounded-3xl bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
              Pagina Form
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Formulario simples
            </h1>
            <p className="mt-3 max-w-2xl text-base text-zinc-600">
              Preencha nome, idade e endereco. Ao enviar, os dados aparecem ao
              lado para facilitar o teste da pagina.
            </p>
          </div>

          <nav className="flex gap-3">
            <Link
              href="/"
              className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium transition hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
            >
              Inicio
            </Link>
            <Link
              href="/sobre"
              className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              Sobre
            </Link>
          </nav>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="nome" className="text-sm font-medium">
                  Nome
                </label>
                <input
                  id="nome"
                  type="text"
                  placeholder="Digite seu nome"
                  className={inputClassName}
                  {...register("nome")}
                />
                {errors.nome ? (
                  <p className="mt-2 text-sm text-red-600">{errors.nome.message}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="idade" className="text-sm font-medium">
                  Idade
                </label>
                <input
                  id="idade"
                  type="number"
                  min="1"
                  max="120"
                  placeholder="Digite sua idade"
                  className={inputClassName}
                  {...register("idade")}
                />
                {errors.idade ? (
                  <p className="mt-2 text-sm text-red-600">{errors.idade.message}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="endereco" className="text-sm font-medium">
                  Endereco
                </label>
                <input
                  id="endereco"
                  type="text"
                  placeholder="Rua, numero e bairro"
                  className={inputClassName}
                  {...register("endereco")}
                />
                {errors.endereco ? (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.endereco.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Enviar formulario"}
              </button>
            </form>
          </div>

          <aside className="rounded-3xl bg-zinc-900 p-8 text-white shadow-sm">
            <h2 className="text-2xl font-semibold">Resumo</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Esse formulario foi feito para praticar rotas, validacao e
              estrutura basica com Next.js.
            </p>

            {submittedData ? (
              <div className="mt-8 space-y-4 rounded-3xl bg-white/10 p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-zinc-300">
                  Dados enviados
                </p>
                <div>
                  <p className="text-xs text-zinc-400">Nome</p>
                  <p className="text-lg font-medium">{submittedData.nome}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Idade</p>
                  <p className="text-lg font-medium">{submittedData.idade}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Endereco</p>
                  <p className="text-lg font-medium">{submittedData.endereco}</p>
                </div>
              </div>
            ) : (
              <div className="mt-8 rounded-3xl border border-dashed border-white/20 p-6 text-sm leading-6 text-zinc-300">
                Nenhum dado enviado ainda. Preencha o formulario para ver o
                resumo aqui.
              </div>
            )}
          </aside>
        </section>
      </main>
    </div>
  );
}
