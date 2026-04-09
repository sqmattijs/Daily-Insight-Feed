import johnImage from "@assets/JOHN_for_web_clean_1775766400063.png";

const QUOTES = [
  {
    quote: "De klant die zegt dat uw trailer te duur is, rijdt morgen 120.000 km met iets goedkopers — en betaalt er €22.000 meer voor over 10 jaar.",
    punchline: "U mag hem dat dan rustig herinneren.",
    week: "Week 7 april",
  },
  {
    quote: "Wie geen trailer verkoopt wanneer diesel met €10.000/jaar stijgt, verkoopt ook geen paraplu's in de regen.",
    punchline: "Het moment is nu. Het gesprek is klaar. De klant wacht.",
    week: "Week 7 april",
  },
  {
    quote: "EURIBOR stijgt 5 basispunten. Uw klant slaapt niet. U belt morgen.",
    punchline: "Niet om te verkopen. Gewoon om te vragen hoe het gaat met zijn leasevervaldatum.",
    week: "Week 7 april",
  },
];

const pick = QUOTES[new Date().getDate() % QUOTES.length];

export default function WeeklyQuote() {
  return (
    <section className="py-10">
      <div
        className="rounded-xl overflow-hidden border border-[#ebeff5]"
        style={{ background: "linear-gradient(135deg, #001f4d 0%, #002856 60%, #003d80 100%)" }}
      >
        <div className="flex flex-col md:flex-row items-center gap-0">
          {/* John */}
          <div className="flex-shrink-0 md:w-48 flex items-end justify-center pt-6 md:pt-0 md:pb-0 px-6">
            <img
              src={johnImage}
              alt="John"
              className="h-44 w-auto object-contain"
              style={{ mixBlendMode: "screen", filter: "brightness(1.15)" }}
            />
          </div>

          {/* Quote */}
          <div className="flex-1 px-6 md:px-8 py-8 md:py-10 border-t md:border-t-0 md:border-l border-white/8">
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#3fa535] mb-4">
              ⚡ John's Quote van de Week · {pick.week}
            </p>
            <blockquote className="text-white text-[16px] md:text-[18px] font-bold leading-relaxed mb-3">
              "{pick.quote}"
            </blockquote>
            <p className="text-white/45 text-[13px] font-medium italic mb-6">
              — {pick.punchline}
            </p>
            <div className="flex items-center gap-3">
              <div
                className="h-px flex-1"
                style={{ background: "linear-gradient(90deg, rgba(63,165,53,0.4), transparent)" }}
              />
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20">
                STAS · Waregem · Elke week opnieuw
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
