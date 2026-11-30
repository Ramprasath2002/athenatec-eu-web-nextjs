import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, CheckCircle2 } from "lucide-react";
import { INSIGHTS_DATA } from "../../data/euContent";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHTS_DATA.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = INSIGHTS_DATA.find((i) => i.slug === slug);
  if (!item) return { title: "Insight Not Found" };

  return {
    title: item.title,
    description: item.excerpt,
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = INSIGHTS_DATA.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  const related = INSIGHTS_DATA.filter((i) => i.slug !== slug).slice(0, 3);

  return (
    <article className="bg-white py-16">
      <div className="eu-container max-w-4xl">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#17ace4] transition mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to Insights</span>
        </Link>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#e6f4fc] px-3 py-1 text-xs font-semibold text-[#0092d6]">
              {item.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock size={12} />
              {item.readTime}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-[#15356e] sm:text-4xl lg:text-5xl leading-tight">
            {item.title}
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed font-medium">
            {item.excerpt}
          </p>
        </div>

        <div className="relative mt-8 h-80 sm:h-96 w-full overflow-hidden rounded-2xl border border-slate-200">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Highlights */}
        {item.highlights && item.highlights.length > 0 && (
          <div className="my-10 rounded-2xl border border-sky-100 bg-[#f5fafd] p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#15356e] mb-3">
              Executive Highlights
            </h3>
            <ul className="space-y-2.5">
              {item.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#17ace4]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Body Sections */}
        <div className="space-y-8 text-slate-700 leading-relaxed">
          {item.sections.map((sec, i) => (
            <div key={i} className="space-y-3">
              <h2 className="text-2xl font-bold text-[#15356e] mt-6">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pi) => (
                <p key={pi} className="text-base text-slate-600 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 pt-2">
                  {sec.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Related Insights */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-slate-200 pt-12">
            <h3 className="text-xl font-bold text-[#15356e] mb-6">
              More Insights & Updates
            </h3>
            <div className="grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <div key={r.slug} className="rounded-xl border border-slate-200/80 p-4 hover:border-[#17ace4] transition">
                  <p className="text-[11px] font-semibold text-[#0092d6] uppercase tracking-wider">{r.category}</p>
                  <h4 className="mt-1 text-sm font-bold text-[#15356e] line-clamp-2">
                    <Link href={`/insights/${r.slug}`} className="hover:text-[#17ace4]">
                      {r.title}
                    </Link>
                  </h4>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
