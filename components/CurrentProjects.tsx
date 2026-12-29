import Link from "next/link";
import { featuredProjects, projects } from "@/data/projects";
import { bodyClass, containerClass, eyebrowClass, headingClass, ProjectStatus, secondaryButtonClass, sectionClass, textLinkClass } from "@/components/PortfolioUi";

const mediaMeta: Record<string, { label: string; width: number; height: number }> = {
  transcription: { label: "Транскрибатор · @sellershelp_voice_bot", width: 520, height: 404 },
  reviews: { label: "Отзывы · @sellershelp_reviews_bot", width: 500, height: 404 },
  contracts: { label: "Генератор договоров · начало договора", width: 600, height: 400 },
};

export default function CurrentProjects() {
  return <section id="projects" className={sectionClass}><div className={containerClass}>
    <div className="mb-7 flex flex-col items-start justify-between gap-6 min-[901px]:flex-row min-[901px]:items-end"><div><p className={eyebrowClass}>Задачи и решения</p><h2 className={headingClass}>От рабочего процесса<br />к полезному инструменту</h2><p className={`${bodyClass} mt-4 max-w-[670px]`}>Три примера из одной экосистемы SellersHelp AI. Работа с записями, отзывами и документами знакома и другим бизнесам.</p></div><Link className={`${textLinkClass} shrink-0`} href="/projects">Все проекты →</Link></div>
    <div>{featuredProjects.map(project => {
      const reversed = project.id === "reviews";
      const media = project.evidence;
      return <article key={project.id} aria-labelledby={`case-title-${project.id}`} className={`grid gap-x-9 gap-y-5 border-t border-white/[.14] py-7 last:border-b min-[761px]:py-8 grid-cols-1 min-[761px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] min-[761px]:grid-rows-[auto_1fr]`}>
        <div className={`min-w-0 ${reversed ? "min-[761px]:col-start-2" : "min-[761px]:col-start-1"} row-start-1`}><ProjectStatus project={project} /><h3 id={`case-title-${project.id}`} className="mt-2.5 font-onest text-[25px] font-medium leading-[1.16] tracking-[-.035em] text-[#f4f3fa] min-[901px]:text-[28px]">{project.title}</h3></div>
        {media && <figure className={`row-start-2 min-w-0 w-full max-w-[500px] min-[761px]:row-span-2 min-[761px]:row-start-1 min-[761px]:mt-[30px] min-[761px]:max-w-[420px] ${reversed ? "min-[761px]:col-start-1" : "min-[761px]:col-start-2 min-[761px]:justify-self-end"}`}><a className="block overflow-hidden rounded-xl border border-white/10" href={media.file} target="_blank" rel="noopener noreferrer" aria-label={`Увеличить экран: ${project.title}`}><img className="block h-auto w-full" src={media.thumb || media.file} alt={media.alt} width={mediaMeta[project.id]?.width} height={mediaMeta[project.id]?.height} /></a><figcaption className="mt-[9px] flex flex-wrap justify-between gap-x-3.5 gap-y-1.5 text-xs text-[#9292a5]"><span>{mediaMeta[project.id]?.label}</span><a className="whitespace-nowrap text-[#b8b6ff] underline underline-offset-[3px]" href={media.file} target="_blank" rel="noopener noreferrer">Увеличить ↗</a></figcaption></figure>}
        <div className={`min-w-0 self-start row-start-3 min-[761px]:row-start-2 ${reversed ? "min-[761px]:col-start-2" : "min-[761px]:col-start-1"}`}><p className={`${bodyClass} max-w-[600px] text-[15px] min-[761px]:text-base`}>{project.purpose}</p><Link className={`${textLinkClass} mt-[19px]`} href={`/cases/${project.caseSlug}`}>Разобрать кейс →</Link></div>
      </article>;
    })}</div>
    <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between min-[761px]:p-6"><p className={`${bodyClass} max-w-[640px]`}>Здесь три подробно разобранных кейса. В каталоге — все {projects.length} проектов: боты, калькуляторы, сайты и внутренние инструменты.</p><Link className={`${secondaryButtonClass} w-full shrink-0 min-[761px]:w-auto`} href="/projects">Все {projects.length} проектов →</Link></div>
  </div></section>;
}
