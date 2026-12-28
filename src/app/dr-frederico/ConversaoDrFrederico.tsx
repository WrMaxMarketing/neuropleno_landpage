"use client";
import Script from "next/script";
import { useEffect } from "react";

// Conta do Google Ads do Dr. Frederico, separada da conta da clínica.
// Vale só em /dr-frederico. A tag gtag.js já é carregada pelo layout (GoogleTag).
const CONTA = "AW-18661067174";
const CONVERSAO_WHATSAPP = "AW-18661067174/ay3MCPbJldcdEKaTpcJF";

export default function ConversaoDrFrederico() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest("a");
      if (link && link.href.includes("wa.me")) {
        window.gtag?.("event", "conversion", { send_to: CONVERSAO_WHATSAPP });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <Script id="google-ads-dr-frederico" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){dataLayer.push(arguments);};
      window.gtag('config', '${CONTA}');
    `}</Script>
  );
}
