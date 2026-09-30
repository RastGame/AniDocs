import Link from 'next/link';
import { ArrowRight, BookOpen, Layers3, Settings2, ShieldCheck, Sparkles } from 'lucide-react';

const guides = [
  {
    href: '/docs/general/getting-started',
    icon: BookOpen,
    number: '01',
    title: 'Початок роботи',
    description: 'Додай Ani на сервер і пройди базове налаштування.',
  },
  {
    href: '/docs/general/modules',
    icon: Layers3,
    number: '02',
    title: 'Можливості бота',
    description: 'Огляд модерації, рівнів, привітань та інших модулів.',
  },
  {
    href: '/docs/general/dashboard',
    icon: Settings2,
    number: '03',
    title: 'Налаштування',
    description: 'Розберися з параметрами модулів і поведінкою сервера.',
  },
];

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="relative isolate overflow-hidden border-b border-fd-border">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_0%,color-mix(in_srgb,var(--color-cyan-500)_12%,transparent),transparent_45%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-card px-3 py-1.5 text-sm text-fd-muted-foreground">
              <Sparkles className="size-4 text-cyan-500" aria-hidden="true" />
              Документація Ani
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-fd-foreground sm:text-5xl md:text-6xl">
              Більше часу для спільноти.
              <span className="mt-2 block text-cyan-600 dark:text-cyan-400">Менше рутини.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-fd-muted-foreground">
              Тут зібрано все, щоб швидко запустити Ani, налаштувати модулі та зрозуміти, як бот допомагає керувати Discord-сервером.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/docs/general/getting-started"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-cyan-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
              >
                Розпочати
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-fd-border bg-fd-background px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-muted"
              >
                Відкрити документацію
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-xl bg-cyan-500/10 blur-2xl" />
            <div className="overflow-hidden rounded-lg border border-fd-border bg-fd-card shadow-xl">
              <div className="flex items-center justify-between border-b border-fd-border px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="grid size-9 place-items-center rounded-md bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-fd-foreground">Ani setup</p>
                    <p className="text-xs text-fd-muted-foreground">Три кроки до старту</p>
                  </div>
                </div>
                <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Готово до запуску
                </span>
              </div>
              <ol className="divide-y divide-fd-border">
                {[
                  ['01', 'Додай Ani', 'Запроси бота на свій Discord-сервер'],
                  ['02', 'Обери модулі', 'Увімкни потрібні функції для спільноти'],
                  ['03', 'Перевір налаштування', 'Задай канали та поведінку бота'],
                ].map(([number, title, description], index) => (
                  <li className="flex gap-4 px-5 py-4" key={number}>
                    <span className={`grid size-8 shrink-0 place-items-center rounded-md text-xs font-semibold ${index === 0 ? 'bg-cyan-500 text-white' : 'bg-fd-muted text-fd-muted-foreground'}`}>
                      {number}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-fd-foreground">{title}</p>
                      <p className="mt-1 text-xs leading-5 text-fd-muted-foreground">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="flex items-center gap-2 border-t border-fd-border bg-fd-muted/40 px-5 py-3 text-xs text-fd-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Інструкції українською
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">Швидка навігація</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fd-foreground">З чого почати</h2>
          </div>
          <Link href="/docs" className="inline-flex items-center gap-2 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground">
            Усі матеріали <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {guides.map(({ href, icon: Icon, number, title, description }) => (
            <Link
              className="group rounded-md border border-fd-border bg-fd-background p-5 transition-colors hover:border-cyan-500/50 hover:bg-fd-card"
              href={href}
              key={href}
            >
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-md bg-fd-muted text-cyan-700 dark:text-cyan-400">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-fd-muted-foreground">{number}</span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-fd-foreground">{title}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-fd-muted-foreground">{description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-700 transition-colors group-hover:text-cyan-600 dark:text-cyan-400">
                Читати <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
