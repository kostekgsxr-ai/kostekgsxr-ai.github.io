"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

// --- SYSTEM STAWKOWY I RABATOWY ---
const DISCOUNTS = { threshold1: 3, pct1: 0.10, threshold2: 7, pct2: 0.20 };

// --- DEFINICJA USŁUG OGRODNICZYCH (WYCENA INDYWIDUALNA) ---
const GARDEN_SERVICES = [
  { id: "srv_zakladanie", title: "Zakładanie ogrodów", desc: "Kompleksowa realizacja od projektu, przez nasadzenia, aż po trawnik." },
  { id: "srv_pielegnacja", title: "Pielęgnacja zieleni", desc: "Cięcie krzewów, nawożenie, wertykulacja i całoroczna opieka nad ogrodem." },
  { id: "srv_niwelacja", title: "Niwelacja terenu", desc: "Kształtowanie geometrii gruntu, usuwanie darni i przygotowanie podłoża." },
  { id: "srv_nawodnienia", title: "Systemy nawadniania", desc: "Projekt i montaż automatycznych linii kroplujących oraz zraszaczy." },
  { id: "srv_automatyzacja", title: "Automatyzacja (Smart Garden)", desc: "Integracja robotów koszących i sterowania nawadnianiem z poziomu aplikacji." },
];

export default function Home() {
  const [selectedMachineIdx, setSelectedMachineIdx] = useState(0);
  const [rentDays, setRentDays] = useState(1);
  const [deliveryMode, setDeliveryMode] = useState<"pickup" | "delivery">("pickup");
  
  // Stan dla wybranych usług ogrodniczych
  const [selectedServices, setSelectedServices] = useState<Record<string, boolean>>(
    GARDEN_SERVICES.reduce((acc, srv) => ({ ...acc, [srv.id]: false }), {})
  );

  const [phone, setPhone] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  const machines = [
    { id: "01", title: "Glebogryzarki", basePrice: 250, deposit: 500, desc: "Niezastąpione przy zakładaniu trawników. Szybko spulchniają, mieszają i przygotowują ziemię pod siew.", image: "/Glebogryzarka.jpeg", statusText: "Dostępne od ręki" },
    { id: "02", title: "Aeratory rurkowe", basePrice: 350, deposit: 600, desc: "Profesjonalne napowietrzanie głębokich warstw trawnika, pobudzające korzenie do silnego wzrostu.", image: "/aerator.jpg", statusText: "Dostępne od ręki" },
    { id: "03", title: "Koparki łańcuchowe", basePrice: 350, deposit: 800, desc: "Idealne do szybkich wykopów liniowych pod przewody oraz systemy automatycznego nawadniania ogrodu.", image: "/koparka..png", statusText: "Dostępne od ręki" },
    { id: "04", title: "Rozdrabniacze", basePrice: 350, deposit: 500, desc: "Mocny sprzęt do sprawnego czyszczenia ogrodu i rozdrabniania gałęzi po wycince drzew.", image: "/rozdrabniacz.jpeg", statusText: "Dostępne od ręki" }
  ];

  const faqData = [
    { q: "Jak wygląda odbiór maszyn?", a: "Stawiamy na wygodny odbiór osobisty w naszej bazie w Rykach. Sprzęt wydajemy czysty, w pełni sprawny i zatankowany. Na miejscu przechodzisz krótkie, darmowe szkolenie z obsługi." },
    { q: "Czy oferujecie dowóz na działkę?", a: "Tak, obsługujemy Ryki oraz okoliczne miejscowości w promieniu do 50 km (np. Puławy, Dęblin, Garwolin). Dowóz i odbiór są opcją dodatkowo płatną." },
    { q: "W jakim stanie jest Wasz sprzęt?", a: "Wszystkie maszyny w naszej wypożyczalni są nowe i regularnie serwisowane. Dzięki temu masz pewność, że wypożyczasz niezawodny sprzęt klasy premium." }
  ];

  // --- LOGIKA KALKULATORA ---
  const currentMachine = machines[selectedMachineIdx];
  const rawTotal = currentMachine.basePrice * rentDays;
  
  let discountPct = 0;
  if (rentDays >= DISCOUNTS.threshold2) discountPct = DISCOUNTS.pct2;
  else if (rentDays >= DISCOUNTS.threshold1) discountPct = DISCOUNTS.pct1;
  
  const discountVal = rawTotal * discountPct;
  const hardwareTotal = rawTotal - discountVal;
  
  const activeServicesCount = GARDEN_SERVICES.filter(srv => selectedServices[srv.id]).length;

  // Suma netto opiera się na sprzęcie (logistyka wyceniana indywidualnie od 150 zł)
  const netTotal = hardwareTotal;
  const grossTotal = netTotal * 1.23;

  const toggleService = (id: string) => {
    setSelectedServices(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setFormStatus("sending");
    setTimeout(() => setFormStatus("success"), 1500);
  };

  return (
    <main className="bg-[#030304] text-zinc-100 font-sans antialiased selection:bg-orange-500 selection:text-black min-h-screen relative pb-24 md:pb-0">
      
      {/* BACKGROUND TECH GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c10_1px,transparent_1px),linear-gradient(to_bottom,#0c0c10_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none z-0" />

      {/* ================= HERO SECTION (CINEMATIC FULL CANVAS) ================= */}
      <section className="relative w-full h-screen flex flex-col justify-between overflow-hidden z-10">
        
        {/* FILTR I MATRYCA STRONY GŁÓWNEJ */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none scale-105 filter brightness-[0.35] contrast-[1.05] saturate-[0.85]">
          <img src="/Glebogryzarka.jpeg" alt="N48 Showroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030304] via-transparent to-black/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030304]/60 via-transparent to-[#030304]/60" />
        </div>

        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-orange-600/15 via-amber-600/5 to-transparent rounded-full blur-[140px] pointer-events-none z-0 animate-pulse" />

        {/* NAVIGATION HEADER */}
        <header className="relative z-10 max-w-7xl mx-auto px-6 w-full h-24 flex items-center justify-between font-mono text-xs tracking-widest text-zinc-400">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white tracking-tighter font-sans">N48</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="tel:+48508411669" className="text-zinc-200 hover:text-white font-sans text-sm font-bold transition-all tracking-tight">[ +48 508 411 669 ]</a>
            <a href="#katalog" className="text-white text-[10px] font-bold uppercase border border-white/20 px-6 py-3 rounded-full bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all">
              KALKULATOR
            </a>
          </div>
        </header>

        {/* REWELACYJNY PLAKATOWY UKŁAD TEKSTU BEZ BOKSU ZDJĘCIA */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center lg:text-left my-auto space-y-6">
          <div className="space-y-6 max-w-4xl">
            <span className="font-mono text-[9px] font-black tracking-[0.35em] uppercase text-orange-400 bg-orange-500/10 border border-orange-500/20 px-4 py-2 rounded-lg inline-block">
              FABRYCZNIE NOWA FLOTA SEZON 2026
            </span>
            
            <h1 className="text-6xl md:text-[8.5rem] font-black leading-none tracking-tighter uppercase font-mono select-none text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-orange-500">
              WYNAJEM.
            </h1>
            
            <p className="text-zinc-300 text-base md:text-xl font-light max-w-2xl leading-relaxed font-sans mx-auto lg:mx-0">
              Wydajemy sprzęt zatankowany, w 100% sprawny i gotowy do natychmiastowej pracy w terenie. 
              Wybierz moduł poniżej, ustaw czas najmu i zarezerwuj jednostkę bez zbędnych formalności.
            </p>

            <div className="grid grid-cols-3 gap-4 font-mono max-w-lg border border-white/[0.04] bg-black/40 backdrop-blur-md p-4 rounded-xl mx-auto lg:mx-0 text-left">
              <div className="border-r border-white/[0.04] pr-2">
                <span className="text-[8px] text-zinc-600 block mb-1 uppercase tracking-widest">// PARAMETR FLOTY</span>
                <span className="text-sm font-black text-white tracking-tight">100% FABRYCZNY</span>
                <div className="w-full bg-zinc-900 h-1 mt-1.5 rounded-full overflow-hidden"><div className="bg-orange-500 h-full w-[100%]" /></div>
              </div>
              <div className="border-r border-white/[0.04] px-4">
                <span className="text-[8px] text-zinc-600 block mb-1 uppercase tracking-widest">// CZAS DYSPOZYCJI</span>
                <span className="text-sm font-black text-orange-400 tracking-tight">&lt; 15 MIN</span>
                <div className="w-full bg-zinc-900 h-1 mt-1.5 rounded-full overflow-hidden"><div className="bg-orange-400 h-full w-[85%]" /></div>
              </div>
              <div className="pl-4">
                <span className="text-[8px] text-zinc-600 block mb-1 uppercase tracking-widest">// LOGISTYKA PROX</span>
                <span className="text-sm font-black text-white tracking-tight">DO 50 KM</span>
                <div className="w-full bg-zinc-900 h-1 mt-1.5 rounded-full overflow-hidden"><div className="bg-zinc-700 h-full w-[60%]" /></div>
              </div>
            </div>

            <div className="pt-2">
              <a href="#katalog" className="bg-orange-500 text-black font-bold text-xs uppercase tracking-widest px-12 py-5 rounded-xl hover:bg-white transition-all inline-block shadow-xl shadow-orange-500/10">
                PRZEJDŹ DO WYCENY
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-6 flex flex-col sm:flex-row justify-between items-center text-[9px] font-mono text-zinc-500 uppercase tracking-widest border-t border-white/5 gap-4">
          <div>LOKALIZACJA CENTRALNA: RYKI (08-500) // WĘZEŁ LOGISTYCZNY</div>
          <div>DOKUMENT: FAKTURA VAT 23% / PARAGON TERMINOWY</div>
        </div>
      </section>

      {/* ================= INDUSTRIAL HORIZONTAL TICKER ================= */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-black py-4 border-y border-black overflow-hidden relative z-20 font-mono text-xs font-black uppercase select-none tracking-[0.25em] shadow-xl">
        <div className="flex gap-16 whitespace-nowrap animate-marquee">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-16">
              <span>/// TRANSPARENTNY ROZLICZENIOWY SYSTEM NETTO/BRUTTO</span>
              <span>/// ZERO UKRYTYCH OPŁAT REZERWACYJNYCH</span>
              <span>/// DYNAMICZNE ZNIŻKI WOLUMENOWE</span>
              <span>/// FABRYCZNIE NOWE JEDNOSTKI OPERACYJNE</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= KONFIGURATOR PLATFORMY ================= */}
      <section id="katalog" className="py-32 px-6 max-w-7xl mx-auto relative z-10 border-t border-white/5">
        <div className="max-w-3xl mb-24 space-y-2">
          <span className="text-orange-500 font-mono text-xs font-bold uppercase tracking-widest block">// PREMIUM GLASS INTERFACE</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-white font-mono">KONFIGURATOR DOSTAWY I USŁUG</h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEWA STRONA */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* BLOK 1: WYNAJEM MASZYN */}
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-zinc-500 uppercase block tracking-widest">// 01 // MODUŁ SPRZĘTOWY (STAWKI DOBOWE)</span>
              <div className="grid grid-cols-1 gap-3">
                {machines.map((m, idx) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMachineIdx(idx)}
                    className={`relative flex flex-col sm:flex-row items-stretch cursor-pointer transition-all duration-300 rounded-2xl overflow-hidden border backdrop-blur-md ${selectedMachineIdx === idx ? 'border-orange-500 bg-white/[0.04]' : 'border-white/[0.04] bg-white/[0.01] opacity-40 hover:border-white/10 hover:opacity-90'}`}
                  >
                    <div className="w-full sm:w-48 aspect-[16/10] sm:aspect-auto relative overflow-hidden bg-black shrink-0 border-b sm:border-b-0 sm:border-r border-white/5">
                      <img src={m.image} alt={m.title} className="w-full h-full object-cover filter contrast-[1.02]" />
                      <div className="absolute top-3 left-3 bg-black/80 px-2 py-0.5 border border-white/5 font-mono text-[8px] text-zinc-500">
                        ID: {m.id}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-baseline justify-between gap-4 mb-2">
                          <h3 className="text-lg font-bold text-white tracking-tight uppercase font-mono">{m.title}</h3>
                          <span className="text-orange-400 font-mono font-bold text-sm tracking-tight">{m.basePrice} zł <span className="text-[10px] text-zinc-500 font-normal uppercase">/ d</span></span>
                        </div>
                        <p className="text-zinc-400 text-xs font-light leading-relaxed max-w-md">{m.desc}</p>
                      </div>

                      <div className="flex items-center gap-4 border-t border-white/5 pt-4 mt-4 font-mono text-[9px] tracking-wider uppercase text-zinc-500">
                        <span className="text-emerald-400 flex items-center gap-1.5 font-bold"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> {m.statusText}</span>
                        <span>// KONTROLA JAKOŚCI OK</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BLOK 2: USŁUGI OGRODNICZE */}
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-zinc-500 uppercase block tracking-widest">// 02 // USŁUGI WYKONAWCZE (INDYWIDUALNE SZACUWANIE KOSZTÓW)</span>
              <div className="grid grid-cols-1 gap-3">
                {GARDEN_SERVICES.map((srv) => {
                  const isEnabled = selectedServices[srv.id];

                  return (
                    <div
                      key={srv.id}
                      onClick={() => toggleService(srv.id)}
                      className={`p-6 rounded-2xl border backdrop-blur-md transition-all duration-300 flex items-center justify-between gap-6 cursor-pointer ${isEnabled ? "border-amber-500 bg-white/[0.03]" : "border-white/[0.04] bg-white/[0.01] opacity-60 hover:opacity-100"}`}
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <input type="checkbox" checked={isEnabled} readOnly className="mt-1 accent-orange-500 h-4 w-4 cursor-pointer rounded" />
                        <div>
                          <h4 className="text-white font-mono text-sm font-bold uppercase">{srv.title}</h4>
                          <p className="text-zinc-400 text-xs font-light mt-0.5">{srv.desc}</p>
                        </div>
                      </div>

                      <div className="text-right font-mono text-[10px] shrink-0 text-zinc-400 uppercase border border-white/5 bg-white/[0.02] px-4 py-2 rounded-xl tracking-wider font-semibold">
                        Wycena indywidualna
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* PRAWA STRONA: PANEL PODSUMOWANIA */}
          <div className="lg:col-span-5 flex flex-col justify-between p-10 border border-white/10 bg-white/[0.02] backdrop-blur-xl rounded-3xl shadow-2xl relative overflow-hidden">
            
            <AnimatePresence>
              {formStatus === "success" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black z-30 flex flex-col items-center justify-center p-8 text-center font-mono rounded-3xl">
                  <div className="w-12 h-12 border border-emerald-500 text-emerald-400 flex items-center justify-center text-xl font-bold mb-4 rounded-full">✓</div>
                  <h3 className="text-white font-black text-base uppercase">ZGŁOSZENIE NADANE</h3>
                  <p className="text-zinc-500 text-xs mt-3 max-w-xs font-sans font-light leading-relaxed">
                    Specyfikacja najmu maszyny <span className="text-orange-400 font-bold">{currentMachine.title}</span> została zapisana. Dyspozytor z bazy w Rykach oddzwoni w 15 minut, aby doprecyzować warunki i przygotować darmową wycenę wybranych prac.
                  </p>
                  <button onClick={() => setFormStatus("idle")} className="mt-8 border border-white/10 text-zinc-400 text-xs uppercase tracking-widest px-5 py-2.5 hover:border-white/20 transition-colors rounded-full">
                    RESET KONSOLI
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <div className="pb-6 border-b border-white/5 mb-8 flex justify-between items-center font-mono">
                <div>
                  <span className="text-zinc-500 text-[9px] uppercase block tracking-widest">SPRZĘT BAZOWY</span>
                  <span className="text-lg font-black text-white uppercase tracking-tight font-mono">{currentMachine.title}</span>
                </div>
                <span className="text-[10px] text-zinc-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded">{currentMachine.id}</span>
              </div>

              <div className="mb-8">
                <div className="flex justify-between items-center mb-3 font-mono text-xs uppercase font-bold">
                  <span className="text-zinc-400">Czas operacyjny sprzętu:</span>
                  <span className="text-orange-400 font-bold bg-orange-500/10 px-2.5 py-0.5 border border-orange-500/20 rounded-md">{rentDays} DNI</span>
                </div>
                <input 
                  type="range" min="1" max="30" value={rentDays} onChange={(e) => setRentDays(parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-800 appearance-none cursor-pointer accent-orange-500 rounded-full"
                />
                <div className="flex justify-between font-mono text-[8px] text-zinc-600 mt-2 uppercase tracking-wider">
                  <span>1 dzień</span>
                  <span>&gt;= 3 dni (-10%)</span>
                  <span>&gt;= 7 dni (-20%)</span>
                  <span>30 dni</span>
                </div>
              </div>

              <div className="mb-8 border-t border-white/5 pt-8">
                <div className="grid grid-cols-2 gap-2 font-mono text-[10px] font-bold uppercase mb-4 tracking-widest">
                  <button onClick={() => setDeliveryMode("pickup")} className={`py-3 border transition-all ${deliveryMode === "pickup" ? "border-orange-500 bg-orange-500/5 text-white" : "border-white/5 bg-transparent text-zinc-500"}`}>
                    ODBIÓR OSOBISTY
                  </button>
                  <button onClick={() => setDeliveryMode("delivery")} className={`py-3 border transition-all ${deliveryMode === "delivery" ? "border-orange-500 bg-orange-500/5 text-white" : "border-white/5 bg-transparent text-zinc-500"}`}>
                    DOSTAWA LAWETĄ
                  </button>
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 space-y-3 font-mono text-xs uppercase text-zinc-400">
                <div className="flex justify-between">
                  <span>Wycena maszynowa najmu:</span>
                  <span className="text-zinc-200">{hardwareTotal.toFixed(2)} zł</span>
                </div>
                {discountVal > 0 && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Upust progresywny najmu (-{(discountPct * 100)}%):</span>
                    <span>-{discountVal.toFixed(2)} zł</span>
                  </div>
                )}
                
                {/* TUTAJ: POPRAWIONE WYŚWIETLANIE CENY OPERACYJNEJ "OD 150 ZŁ" ZGODNIE Z PROŚBĄ */}
                <div className="flex justify-between items-center">
                  <span>Logistyka i transport (w obie strony):</span>
                  <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${deliveryMode === "delivery" ? "text-orange-400 bg-orange-500/10 border border-orange-500/20" : "text-zinc-500"}`}>
                    {deliveryMode === "delivery" ? "od 150.00 zł" : "0.00 zł"}
                  </span>
                </div>
                
                {activeServicesCount > 0 && (
                  <div className="flex justify-between items-center text-amber-400 font-bold bg-amber-500/5 border border-amber-500/10 p-3 rounded-lg text-[11px]">
                    <span>WYBRANE USŁUGI ({activeServicesCount}):</span>
                    <span className="tracking-tight text-[10px] bg-amber-500 text-black px-2 py-0.5 rounded font-black">WYCENA INDYWIDUALNA</span>
                  </div>
                )}

                <div className="flex justify-between border-b border-white/5 pb-5">
                  <span>Depozyt maszynowy (zwrotny):</span>
                  <span className="text-amber-500">{currentMachine.deposit.toFixed(2)} zł</span>
                </div>
              </div>

              {/* PODSUMOWANIE FINANSOWE */}
              <div className="py-6">
                <div className="flex justify-between items-baseline font-mono">
                  <span className="text-zinc-500 text-xs font-bold tracking-widest">SUMA SPRZĘT NETTO:</span>
                  <span className="text-4xl font-black text-white tracking-tighter">{netTotal.toFixed(2)} ZŁ</span>
                </div>
                <div className="flex justify-between text-[10px] font-mono text-zinc-600 mt-1">
                  <span>Szacowane brutto (z VAT 23%):</span>
                  <span>{grossTotal.toFixed(2)} zł</span>
                </div>
              </div>
            </div>

            {/* FORMULARZ ZGŁOSZENIOWY */}
            <form onSubmit={handleBooking} className="mt-6 border-t border-white/5 pt-6 font-mono">
              <input
                type="tel" required placeholder="WPISZ NUMER TELEFONU" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={formStatus === "sending"}
                className="w-full bg-zinc-950 border border-white/10 px-4 py-4 text-xs font-bold text-white focus:outline-none focus:border-orange-500 transition-colors placeholder-zinc-700 tracking-[0.15em] rounded-xl mb-3 text-center"
              />
              <button
                type="submit" disabled={formStatus === "sending" || !phone}
                className="w-full bg-orange-500 hover:bg-white text-black font-bold font-mono text-xs uppercase tracking-widest py-4 transition-colors disabled:opacity-40 rounded-xl"
              >
                {formStatus === "idle" && "[ ZAREZERWUJ I POPROŚ O WYCENĘ ]"}
                {formStatus === "sending" && "[ PRZETWARZANIE DANYCH... ]"}
              </button>
            </form>

          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-[#040405] py-32 px-6 relative z-10 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-mono text-xs font-black uppercase tracking-widest block mb-2">// OPERATIONAL REGISTRY</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase font-mono">BAZA WIEDZY FAQ</h2>
          </div>
          <div className="space-y-2">
            {faqData.map((item, idx) => (
              <div key={idx} className="border border-white/5 bg-white/[0.01] rounded-xl overflow-hidden">
                <div className="p-5 font-mono text-sm font-bold uppercase text-zinc-200">{item.q}</div>
                <div className="px-5 pb-5 text-zinc-400 font-light text-sm border-t border-white/5 bg-black/40 pt-3 leading-relaxed">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <section id="kontakt" className="relative z-10 bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-32 text-center">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase font-mono mb-6 leading-none">
            ZABEZPIECZ TERMIN <br /><span className="text-orange-500">DLA SWOJEGO OGRODU</span>
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto font-mono text-xs font-black tracking-widest mt-12">
            <a href="tel:+48508411669" className="w-full bg-orange-500 text-black py-5 hover:bg-white transition-colors text-lg rounded-xl">
              +48 508 411 669
            </a>
            <a href="mailto:kontakt@n48.pl" className="w-full border-2 border-zinc-800 bg-zinc-900/40 text-white py-5 hover:bg-zinc-800 transition-colors rounded-xl">
              KONTAKT@N48.PL
            </a>
          </div>
        </div>
      </section>

      {/* ================= FIXED MOBILE CTA PANEL ================= */}
      <div className="fixed bottom-0 inset-x-0 bg-[#0c0c0f]/90 backdrop-blur-md border-t border-white/5 p-3 z-50 flex items-center justify-between md:hidden shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
        <div className="font-mono pl-2">
          <span className="text-[9px] text-zinc-500 block leading-none">// TELE_LINE</span>
          <span className="text-xs font-black text-white tracking-tight">CENTRALNY HUB</span>
        </div>
        <a href="tel:+48508411669" className="bg-orange-500 text-black font-mono font-black text-xs uppercase tracking-widest px-6 py-3.5 rounded-lg">
          [ POŁĄCZ Z BAZĄ ]
        </a>
      </div>

    </main>
  );
}