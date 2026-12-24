import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectCase from "@/components/ProjectCase";
import { caseProjects, getProject } from "@/data/projects";

const siteUrl = "https://yurazlab.ru";

type CasePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseProjects.map((project) => ({ slug: project.caseSlug! }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.caseSlug) return { title: "Кейс не найден | Yuraz Lab" };
  return {
    title: `${project.title} | Yuraz Lab`,
    description: project.purpose,
    alternates: { canonical: `/cases/${project.caseSlug}` },
    openGraph: {
      title: `${project.title} | Yuraz Lab`,
      description: project.purpose,
      url: `/cases/${project.caseSlug}`,
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.caseSlug) notFound();
  const url = `${siteUrl}/cases/${project.caseSlug}`;
  const caseGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: project.title,
        description: project.purpose,
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${siteUrl}/#website` },
        author: { "@id": `${siteUrl}/#person` },
        about: { "@id": `${siteUrl}/#person` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Проекты", item: `${siteUrl}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseGraph).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <ProjectCase project={project} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
