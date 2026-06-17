export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* HERO */}

      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="/ogrody.jpg"
          alt="obsługa ogrodów"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-[#0a0a0a]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-4xl">
            <div className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-6">
              N48 • Obsługa ogrodów
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8">
              Kompleksowa
              <span className="block text-orange-400">
                obsługa ogrodów
              </span>
            </h1>

            <p className="text-2xl text-zinc-300 leading-relaxed max-w-3xl mb-10">
              Stała opieka nad ogrodami, terenami zielonymi
              oraz profesjonalna pielęgnacja posesji.
            </p>

            <div className="flex flex-wrap gap-5">
              <a
                href="tel:+48508411669"
                className="bg-orange-500 hover:bg-orange-400 transition px-8 py-5 rounded-full text-lg font-semibold text-black"
              >
                Zadzwoń teraz
              </a>

              <a
                href="/"
                className="border border-white/10 hover:border-white/40 transition px-8 py-5 rounded-full text-lg"
              >
                Powrót
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-orange-400 uppercase tracking-[0.3em] text-sm mb-5">
              Co wykonujemy
            </div>

            <h2 className="text-5xl md:text-6xl font-black">
              Profesjonalna opieka nad ogrodami
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Stała pielęgnacja",
                desc: "Regularna obsługa ogrodów i terenów zielonych przez cały sezon.",
              },
              {
                title: "Koszenie trawników",
                desc: "Utrzymanie estetycznego i zdrowego trawnika.",
              },
              {
                title: "Przycinanie roślin",
                desc: "Formowanie krzewów, żywopłotów i roślin ozdobnych.",
              },
              {
                title: "Porządki ogrodowe",
                desc: "Usuwanie liści, gałęzi oraz pielęgnacja rabat i ścieżek.",
              },
              {
                title: "Nawożenie i regeneracja",
                desc: "Poprawa kondycji trawników i roślin ozdobnych.",
              },
              {
                title: "Prace sezonowe",
                desc: "Przygotowanie ogrodu do zimy oraz uruchomienie na wiosnę.",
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

      {/* GALLERY */}

      <section className="py-28 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-orange-400 uppercase tracking-[0.3em] text-sm mb-5">
              Realizacje
            </div>

            <h2 className="text-5xl md:text-6xl font-black">
              Ogrody pod stałą opieką
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "/ogrody1.jpg",
              "/ogrody2.jpg",
              "/ogrody3.jpg",
            ].map((img) => (
              <div
                key={img}
                className="overflow-hidden rounded-3xl h-[320px]"
              >
                <img
                  src={img}
                  alt="ogród"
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
            Twój ogród
            <span className="block text-orange-400">
              w profesjonalnych rękach
            </span>
          </h2>

          <p className="text-zinc-400 text-xl leading-relaxed mb-12">
            Skontaktuj się z nami i zamów kompleksową
            obsługę oraz pielęgnację ogrodu.
          </p>

          <a
            href="tel:+48508411669"
            className="inline-block bg-orange-500 hover:bg-orange-400 transition px-10 py-6 rounded-full text-xl font-semibold text-black"
          >
            +48 508 411 669
          </a>
        </div>
      </section>
    </main>
  );
}