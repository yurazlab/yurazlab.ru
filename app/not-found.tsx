import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { containerClass, primaryButtonClass, secondaryButtonClass } from "@/components/PortfolioUi";

export const metadata: Metadata = {
  title: "Страница не найдена | Yuraz Lab",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="py-[72px] min-[761px]:py-[110px]">
        <div className={`${containerClass} max-w-[760px]`}>
          <p className="text-xs uppercase tracking-[.1em] text-[#9292a5]">Ошибка 404</p>
          <h1 className="mt-3 font-onest text-3xl font-bold leading-tight text-white min-[761px]:text-4xl">
            Такой страницы нет
          </h1>
          <p className="mt-4 leading-[1.65] text-[#b5b5c5]">
            Возможно, адрес устарел или в нём опечатка. Начните с главной или посмотрите все проекты.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row">
            <Link href="/" className={primaryButtonClass}>На главную</Link>
            <Link href="/projects" className={secondaryButtonClass}>Все проекты</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
