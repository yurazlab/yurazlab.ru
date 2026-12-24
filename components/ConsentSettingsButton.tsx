"use client";

import { useState } from "react";
import { consentResetEvent, consentStorageKey } from "@/components/AnalyticsConsent";
import { secondaryButtonClass } from "@/components/PortfolioUi";

// Отзыв или изменение согласия на аналитику: сбрасывает решение и снова показывает выбор.
export default function ConsentSettingsButton() {
  const [done, setDone] = useState(false);

  const reset = () => {
    const wasGranted = (() => {
      try {
        const value = window.localStorage.getItem(consentStorageKey);
        window.localStorage.removeItem(consentStorageKey);
        return value === "granted";
      } catch {
        return false;
      }
    })();
    // Уже загруженную Метрику не выгрузить без перезагрузки страницы.
    if (wasGranted) {
      window.location.reload();
      return;
    }
    window.dispatchEvent(new Event(consentResetEvent));
    setDone(true);
  };

  return (
    <div className="mt-3 flex flex-wrap items-center gap-4">
      <button type="button" onClick={reset} className={secondaryButtonClass}>
        Изменить решение о cookie
      </button>
      {done && <span role="status" className="text-sm text-[#9292a5]">Выберите вариант в панели внизу экрана.</span>}
    </div>
  );
}
