import { A } from "@solidjs/router";
import { createEffect, onCleanup } from "solid-js";

export default function PolicyLayout(props) {
  createEffect(() => {
    const previousTitle = document.title;
    document.title = props.title + " | QLink";
    onCleanup(() => { document.title = previousTitle; });
  });

  return (
    <div class="min-h-screen bg-[#121420] text-slate-100 ">
      <header class="border-b border-slate-700 bg-[#1b2432] overflow-auto">
        <nav aria-label="Main" class="mx-auto flex max-w-4xl items-center justify-between px-5 sm:px-8">
          <A href="/"><img src="/logo.svg" alt="QLink home" class="w-24" /></A>
          <A href="/" class="rounded text-sm font-medium text-teal-200 underline-offset-4 hover:underline">Back to QLink</A>
        </nav>
      </header>
      <main class="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-14">
        <article class="rounded-2xl border border-slate-700 bg-[#1b2432]">
          <header class="border-b border-slate-700 px-5 py-7 sm:px-10 sm:py-9">
            <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">{props.title}</h1>
            <p class="mt-3 text-sm text-slate-300">Updated <time datetime="2026-11-27">27 November 2026</time></p>
          </header>
          <div class="space-y-7 px-5 py-7 sm:px-10 sm:py-9 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:max-w-prose [&_p]:leading-7 [&_p]:text-slate-300 [&_a]:text-teal-200 [&_a]:underline">
            {props.children}
          </div>
        </article>
        <nav aria-label="Related page" class="mt-6">
          <A href={props.relatedPath} class="text-teal-200 underline underline-offset-4">{props.relatedTitle}</A>
        </nav>
      </main>
    </div>
  );
}
