import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/content/articles";
import { Markdown } from "@/components/Markdown";
import { CtaBand } from "@/components/CtaBand";
import { Container } from "@/components/ui";
import { site } from "@/config/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ratgeber/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    keywords: a.keywords,
    alternates: { canonical: `/ratgeber/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.description },
  };
}

export default async function ArticlePage({ params }: PageProps<"/ratgeber/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    dateModified: a.updated,
    inLanguage: "de-DE",
    mainEntityOfPage: `${site.url}/ratgeber/${a.slug}`,
    publisher: { "@type": "Organization", name: site.name },
  };
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <article>
        <header className="bg-navy-900 text-white">
          <Container className="max-w-3xl py-14 sm:py-20">
            <nav aria-label="Brotkrumen" className="mb-4 text-sm text-sky-100">
              <Link href="/ratgeber" className="hover:text-white">Ratgeber</Link> / <span>{a.theme}</span>
            </nav>
            <h1 className="text-3xl font-extrabold text-white sm:text-5xl">{a.title}</h1>
            <p className="mt-4 text-lg text-sky-100">{a.description}</p>
            <p className="mt-4 text-xs text-sky-100/70">Aktualisiert: {new Date(a.updated).toLocaleDateString("de-DE")} · {a.readingMinutes} Min. Lesezeit</p>
          </Container>
        </header>
        <Container className="max-w-3xl py-12">
          <Markdown source={a.body} />
          <p className="mt-10 rounded-xl border border-line bg-mist p-4 text-sm text-muted">
            Dieser Artikel enthält allgemeine Informationen und ersetzt keine individuelle Beratung. Rechenbeispiele sind unverbindlich. Für rechtliche und steuerliche Fragen wende dich an Notar:in, Rechtsanwält:in bzw. Steuerberater:in.
          </p>
        </Container>
      </article>
      <CtaBand />
      <Container className="max-w-5xl pb-16">
        <h2 className="mb-5 text-2xl font-bold">Weiterlesen</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} href={`/ratgeber/${r.slug}`} className="rounded-2xl border border-line p-5 hover:border-sky-600">
              <p className="text-xs font-semibold uppercase text-sky-700">{r.theme}</p>
              <p className="mt-1 font-semibold text-navy-900">{r.title}</p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
