import Link from "next/link"

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 sm:space-y-10">
      <section className="space-y-3 text-center sm:space-y-4">
        <h1 className="text-2xl font-semibold sm:text-3xl md:text-4xl">Welkom</h1>
        <p className="mx-auto max-w-2xl text-sm text-gray-700 sm:text-base md:text-lg">
          Eén van deze artikels kan je blik veranderen over AI, veel leesplezier!
        </p>
      </section>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article className="flex h-full flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
          <div className="h-40 w-full bg-gray-200 sm:h-44 md:h-48">
            <img src="/images/Dario.png" alt="Dario Amodei screenshot" className="block h-full w-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-5 px-5 py-6 text-center">
            <h2 className="text-xl leading-tight text-gray-800">Was het verzet van Dario Amodei tegen minister Hegseth het “Ik ben Spartacus!” - moment van Silicon Valley?</h2>
            <Link href="/Page1" className="rounded-full border border-blue-300 px-6 py-1.5 text-blue-500 transition hover:bg-blue-50">
              Lees meer
            </Link>
          </div>
        </article>

        <article className="flex h-full flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
          <div className="h-40 w-full bg-red-200 sm:h-44 md:h-48">
            <img src="/images/Dino.png" alt="Dino screenshot" className="block h-full w-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-5 px-5 py-6 text-center">
            <h2 className="text-xl leading-tight text-gray-800">Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI</h2>
            <Link href="/Page2" className="rounded-full border border-blue-300 px-6 py-1.5 text-blue-500 transition hover:bg-blue-50">
              Lees meer
            </Link>
          </div>
        </article>

        <article className="flex h-full flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm sm:col-span-2 lg:col-span-1">
          <div className="h-40 w-full bg-cyan-200 sm:h-44 md:h-48">
            <img src="/images/cat.png" alt="AI-slop screenshot" className="block h-full w-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-5 px-5 py-6 text-center">
            <h2 className="text-xl leading-tight text-gray-800">Leidt AI-slop tot de dood van sociale media?</h2>
            <Link href="/Page3" className="rounded-full border border-blue-300 px-6 py-1.5 text-blue-500 transition hover:bg-blue-50">
              Lees meer
            </Link>
          </div>
        </article>
      </section>
    </main>
  )
}
