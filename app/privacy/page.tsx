import type { Metadata } from "next";
import ConsentSettingsButton from "@/components/ConsentSettingsButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { containerClass } from "@/components/PortfolioUi";

const title = "Политика конфиденциальности | Yuraz Lab";
const description = "Какие данные собирает сайт yurazlab.ru, зачем, как долго хранит и как отозвать согласие.";
const updated = "24 декабря 2026 года";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, url: "/privacy", type: "website" },
};

const heading = "font-onest text-xl font-semibold text-white";
const link = "text-[#b8b6ff] underline underline-offset-4 hover:text-white";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="py-[46px] min-[761px]:py-[62px]">
        <article className={`${containerClass} max-w-[760px]`}>
          <h1 className="font-onest text-3xl font-bold leading-tight text-white min-[761px]:text-4xl">
            Политика конфиденциальности
          </h1>
          <p className="mt-3 text-sm text-[#9292a5]">Сайт yurazlab.ru · Редакция от {updated}</p>
          <div className="mt-8 space-y-8 text-base leading-7 text-[#b5b5c5]">
            <section aria-labelledby="operator">
              <h2 id="operator" className={heading}>Кто обрабатывает данные</h2>
              <p className="mt-2">
                Оператор персональных данных — индивидуальный предприниматель Зуев Юрий Васильевич (ИНН 772314579555,
                ОГРНИП 321774600034323), внесён в реестр операторов персональных данных Роскомнадзора. Вопросы о данных
                и запросы присылайте на{" "}
                <a href="mailto:yurazlab@gmail.com" className={link}>yurazlab@gmail.com</a>. Политика составлена по
                Федеральному закону № 152-ФЗ «О персональных данных» и действует для всех страниц сайта yurazlab.ru.
              </p>
            </section>

            <section aria-labelledby="data">
              <h2 id="data" className={heading}>Какие данные собираются</h2>
              <p className="mt-2">
                На сайте нет форм, регистрации и оплаты. Данные собираются в двух случаях.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-zinc-100">Статистика посещений</strong> — только если вы нажали
                  «Принять» в уведомлении о cookie. Яндекс Метрика получает cookie, IP-адрес, сведения о браузере и
                  устройстве, открытые страницы, источник перехода, время визита, клики и переходы по ссылкам. Запись
                  действий посетителя (Вебвизор) не ведётся.
                </li>
                <li>
                  <strong className="font-semibold text-zinc-100">Ваши сообщения</strong> — если вы сами пишете в
                  Telegram или на почту: имя, контакт и то, что вы сообщили. Сообщение проходит через выбранный вами
                  сервис, и на него действуют также правила этого сервиса.
                </li>
              </ul>
            </section>

            <section aria-labelledby="purpose">
              <h2 id="purpose" className={heading}>Зачем и на каком основании</h2>
              <p className="mt-2">
                Статистика нужна, чтобы понимать, какие страницы полезны, и улучшать сайт. Сообщения — чтобы ответить
                вам и обсудить задачу. Основание — ваше согласие: для статистики это кнопка «Принять», для сообщений —
                то, что вы сами написали. Данные не продаются и не используются для рекламы.
              </p>
            </section>

            <section aria-labelledby="metrika">
              <h2 id="metrika" className={heading}>Яндекс Метрика</h2>
              <p className="mt-2">
                Статистику обрабатывает ООО «ЯНДЕКС» по поручению оператора, данные хранятся в России. Подробнее —
                в{" "}
                <a href="https://yandex.ru/legal/metrica_termsofuse/" className={link} target="_blank" rel="noopener noreferrer">
                  условиях использования Яндекс Метрики
                </a>
                . Если вы отказались или не ответили на уведомление, Метрика не загружается.
              </p>
            </section>

            <section aria-labelledby="storage">
              <h2 id="storage" className={heading}>Сколько хранятся данные</h2>
              <p className="mt-2">
                Не дольше, чем нужно для указанных целей. Статистика хранится в Яндекс Метрике по её правилам.
                Переписку можно удалить по вашему запросу, если её не нужно хранить по закону.
              </p>
            </section>

            <section aria-labelledby="rights">
              <h2 id="rights" className={heading}>Ваши права</h2>
              <p className="mt-2">
                Вы можете узнать, какие ваши данные обрабатываются, попросить уточнить или удалить их и в любой момент
                отозвать согласие. Напишите на{" "}
                <a href="mailto:yurazlab@gmail.com" className={link}>yurazlab@gmail.com</a> — ответ придёт в срок,
                установленный законом. Вы также вправе обратиться в Роскомнадзор.
              </p>
            </section>

            <section aria-labelledby="cookies">
              <h2 id="cookies" className={heading}>Как отказаться от статистики</h2>
              <p className="mt-2">
                Нажмите кнопку ниже и выберите «Отказаться». Ещё можно удалить cookie в настройках браузера.
              </p>
              <ConsentSettingsButton />
            </section>

            <section aria-labelledby="security">
              <h2 id="security" className={heading}>Защита и изменения</h2>
              <p className="mt-2">
                Сайт работает по защищённому соединению HTTPS, доступ к данным статистики есть только у оператора.
                При изменении политики на этой странице обновится дата редакции.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
