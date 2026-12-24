"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { containerClass, primaryButtonClass, secondaryButtonClass } from "@/components/PortfolioUi";

// Яндекс Метрика загружается только после явного согласия посетителя (152-ФЗ).
// Решение хранится в localStorage; отозвать его можно на странице /privacy.
export const consentStorageKey = "yurazlab-analytics-consent";
export const consentResetEvent = "yurazlab:consent-reset";
const metrikaId = 108760235;

type Consent = "granted" | "denied" | null;

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(consentStorageKey);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export default function AnalyticsConsent() {
  const [consent, setConsent] = useState<Consent | "loading">("loading");

  useEffect(() => {
    setConsent(readConsent());
    const onReset = () => setConsent(null);
    window.addEventListener(consentResetEvent, onReset);
    return () => window.removeEventListener(consentResetEvent, onReset);
  }, []);

  const decide = (value: "granted" | "denied") => {
    try {
      window.localStorage.setItem(consentStorageKey, value);
    } catch {
      // Хранилище недоступно (приватный режим): решение действует до закрытия вкладки.
    }
    setConsent(value);
  };

  return (
    <>
      {consent === "granted" && (
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${metrikaId}', 'ym');
            ym(${metrikaId}, 'init', {
              ssr: true,
              webvisor: false,
              clickmap: true,
              accurateTrackBounce: true,
              trackLinks: true
            });
          `}
        </Script>
      )}
      {consent === null && (
        <div
          role="region"
          aria-label="Согласие на cookie и аналитику"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0F0F1A]/95 py-4 backdrop-blur"
        >
          <div className={`${containerClass} flex flex-col gap-3 min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between min-[761px]:gap-6`}>
            <p className="text-sm leading-[1.55] text-[#b5b5c5]">
              Сайт использует cookie и Яндекс Метрику, чтобы понимать, какие страницы полезны посетителям. Метрика
              включится только с вашего согласия.{" "}
              <Link href="/privacy" className="text-[#b8b6ff] underline underline-offset-4 hover:text-white">
                Политика конфиденциальности
              </Link>
            </p>
            <div className="flex shrink-0 gap-3">
              <button type="button" onClick={() => decide("granted")} className={`${primaryButtonClass} flex-1 min-[761px]:flex-none`}>
                Принять
              </button>
              <button type="button" onClick={() => decide("denied")} className={`${secondaryButtonClass} flex-1 min-[761px]:flex-none`}>
                Отказаться
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
