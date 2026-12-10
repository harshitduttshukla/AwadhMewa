import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Storefront } from "@/components/Storefront";
import { GUIDES, guideUrl } from "@/data/guides";
import { BRAND_NAME, breadcrumbSchema, pageMetadata } from "@/lib/seo";

interface GuideProps {
  params: Promise<{ handle: string }>;
}

export function generateStaticParams() {
  return GUIDES.map(({ handle }) => ({ handle }));
}

async function findGuide(params: GuideProps["params"]) {
  const { handle } = await params;
  const guide = GUIDES.find((item) => item.handle === handle);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: GuideProps) {
  const guide = await findGuide(params);
  return pageMetadata({
    path: guideUrl(guide.handle),
    title: `${guide.title} | ${BRAND_NAME}`,
    description: guide.description,
  });
}

export default async function GuidePage({ params }: GuideProps) {
  const guide = await findGuide(params);
  const crumbs = [{ label: "Home", path: "/" }, { label: guide.title, path: guideUrl(guide.handle) }];

  return (
    <Storefront>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6 text-[#4a443c]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#6E1C1C]">{guide.title}</h1>
        <p>{guide.description}</p>
        {guide.sections.map(({ heading, text }) => (
          <section key={heading} className="space-y-2">
            <h2 className="text-xl font-bold text-[#1C1C1C]">{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p className="text-sm"><a className="text-[#8D2626] underline" href={guide.source.href}>{guide.source.label}</a></p>
        <section className="rounded-2xl bg-[#FBF6EE] p-5">
          <h2 className="text-xl font-bold text-[#6E1C1C] mb-2">Explore the catalogue</h2>
          <ul className="space-y-2">
            {guide.links.map(({ label, href }) => (
              <li key={href}><Link href={href} className="text-[#8D2626] underline">{label}</Link></li>
            ))}
          </ul>
        </section>
      </article>
    </Storefront>
  );
}
