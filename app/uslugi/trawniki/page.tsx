export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* HERO */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="/glebogryzarka.jpeg"
          alt="trawniki"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-[#0a0a0a]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-4xl">
            <div className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-6">
              N48 • Zakładanie trawników
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8">
              Profesjonalne
              <span className="block text-orange-400">trawniki</span>
            </h1>

            <p className="text-2xl text-zinc-300 leading-relaxed max-w-3xl mb-10">
              Kompleksowe przygotowanie terenu, glebogryzowanie,
              wyrównanie, wysiew trawy oraz regeneracja istniejących
              trawników.
            </p>

            <div className="flex flex-wrap gap-5">
              <a
                href="tel:+48508411669"
                className="bg-orange-500 hover:bg-orange-400 transition px-8 py-5 rounded-full text-lg font-semibold"
              >
                Zadzwoń teraz
              </a>

              <a
                href="/"
                className="border border-white/20 hover:border-white/50 transition px-8 py-5 rounded-full text-lg"
              >
                Powrót
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* USŁUGI */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-orange-400 uppercase tracking-[0.3em] text-sm mb-5">
              Co wykonujemy
            </div>

            <h2 className="text-5xl md:text-6xl font-black">
              Zakładanie i regeneracja trawników
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Przygotowanie terenu",
                desc: "Usuwanie starej darni, chwastów oraz wyrównywanie powierzchni pod nowy trawnik.",
              },
              {
                title: "Glebogryzowanie",
                desc: "Spulchnianie i napowietrzanie gleby profesjonalną glebogryzarką.",
              },
              {
                title: "Wysiew trawy",
                desc: "Dobór odpowiedniej mieszanki traw oraz precyzyjny wysiew.",
              },
              {
                title: "Wałowanie",
                desc: "Stabilizacja podłoża oraz poprawa kontaktu nasion z glebą.",
              },
              {
                title: "Renowacja trawników",
                desc: "Dosiew trawy, regeneracja oraz poprawa kondycji starego trawnika.",
              },
              {
                title: "Pielęgnacja",
                desc: "Koszenie, nawożenie i profesjonalna opieka nad trawnikiem.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-zinc-900 border border-white/5 rounded-3xl p-8 hover:border-orange-500/30 transition"
              >
                <div className="text-2xl font-bold mb-5">
                  {item.title}
                </div>

                <p className="text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section className="py-28 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-orange-400 uppercase tracking-[0.3em] text-sm mb-5">
              Realizacje
            </div>

            <h2 className="text-5xl md:text-6xl font-black">
              Efekty naszej pracy
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "/trawnik1.jpg",
              "/trawnik2.jpg",
              "/trawnik3.jpg",
            ].map((img) => (
              <div
                key={img}
                className="overflow-hidden rounded-3xl h-[320px]"
              >
                <img
                  src={img}
                  alt="realizacja"
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-orange-400 uppercase tracking-[0.3em] text-sm mb-5">
            Kontakt
          </div>

          <h2 className="text-5xl md:text-7xl font-black mb-10 leading-tight">
            Chcesz piękny
            <span className="block text-orange-400">zielony trawnik?</span>
          </h2>

          <p className="text-zinc-400 text-xl leading-relaxed mb-12">
            Skontaktuj się z nami i zamów profesjonalne przygotowanie
            oraz założenie trawnika.
          </p>

          <a
            href="tel:+48508411669"
            className="inline-block bg-orange-500 hover:bg-orange-400 transition px-10 py-6 rounded-full text-xl font-semibold"
          >
            +48 508 411 669
          </a>
        </div>
      </section>
    </main>
  )
}