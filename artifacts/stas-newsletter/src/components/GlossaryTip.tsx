import { useState, useRef } from "react";

export const GLOSSARY: Record<string, string> = {
  "CBAM":       "Carbon Border Adjustment Mechanism — EU-heffing op CO₂-intensieve import (staal, aluminium). Importconcurrenten betalen €50–80/t extra. STAS-trailers zijn CBAM-bestendig als Europees product.",
  "EURIBOR":    "Euro Interbank Offered Rate — referentierente waartegen Europese banken aan elkaar lenen. Bepaalt in grote mate de leasetarieven voor trailers. Op dit moment 2.10% (3M).",
  "LME":        "London Metal Exchange — wereldwijde beurs voor metalen futures. De LME-spotprijs aluminium bepaalt de grondstofkosten voor STAS-productie. Nu op $3.520/t (+21% YTD).",
  "TCO":        "Total Cost of Ownership — totale eigendomskosten over de volledige levensduur: aanschaf + brandstof + onderhoud + financiering + restwaarde. STAS scoort sterk op TCO dankzij lager gewicht en hogere restwaarde.",
  "TTF":        "Title Transfer Facility — Europese referentieprijs voor aardgas (€/MWh). Bepalend voor energiekosten bij staal- en lasproductie. Huidig niveau: €50/MWh (+52% vs. jan 2026).",
  "ACEA":       "Association des Constructeurs Européens d'Automobiles — Europese auto- en trailerfabrikanten-associatie. Publiceert kwartaalstatistieken over trailerregistraties per land.",
  "ECB":        "Europese Centrale Bank — bepaalt de basisrente in de eurozone. Houdt rente momenteel stabiel door inflatiedruk vanuit het Midden-Oosten.",
  "Medias":     "STAS-productielocatie in Roemenië (EU-lid). Valt buiten CBAM-bereik. Lagere loonkosten + strategische productie-backup voor de fabriek in Waregem, België.",
  "Schmitz":    "Schmitz Cargobull — de grootste Europese aanhangwagenfabrikant (Duitsland). Heeft recent een productielijn geopend in Roemenië (15.000 kippers/jaar, 8% goedkoper). Directe concurrent voor kipper-segment.",
  "Krone":      "Krone — grote Duitse aanhangwagenfabrikant. Kocht recentelijk Knapen en Schwarzmüller, wat de Europese markt verder consolideert.",
  "Benalu":     "Benalu — Franse fabrikant van aluminium aanhangwagens. Directe concurrent van STAS in het aluminiumsegment, met name in Frankrijk en de Benelux.",
};

interface GlossaryTipProps {
  term: string;
  children?: React.ReactNode;
  className?: string;
}

export default function GlossaryTip({ term, children, className = "" }: GlossaryTipProps) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const definition = GLOSSARY[term];

  if (!definition) return <>{children ?? term}</>;

  const show = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(true);
  };
  const hide = () => {
    timerRef.current = setTimeout(() => setVisible(false), 120);
  };

  return (
    <span
      className={`relative inline ${className}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <span
        className="cursor-help"
        style={{
          textDecoration: "underline",
          textDecorationStyle: "dotted",
          textDecorationColor: "rgba(0,40,86,0.30)",
          textDecorationThickness: "1.5px",
          textUnderlineOffset: "3px",
          transition: "text-decoration-color 0.15s",
        }}
      >
        {children ?? term}
      </span>
      {visible && (
        <span
          className="absolute z-[999] w-72 rounded-2xl text-white text-[11.5px] leading-relaxed px-4 py-3.5 pointer-events-none"
          style={{
            background: "rgba(0,20,50,0.96)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 16px 48px rgba(0,20,60,0.45), 0 0 0 0.5px rgba(255,255,255,0.08)",
            bottom: "calc(100% + 10px)",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <span className="font-black text-[10px] uppercase tracking-[0.15em] text-[#3fa535] block mb-1.5">
            💡 {term}
          </span>
          <span className="text-white/80 font-medium">{definition}</span>
          <span
            className="absolute w-0 h-0"
            style={{
              top: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              borderLeft: "7px solid transparent",
              borderRight: "7px solid transparent",
              borderTop: "7px solid rgba(0,20,50,0.96)",
            }}
          />
        </span>
      )}
    </span>
  );
}
