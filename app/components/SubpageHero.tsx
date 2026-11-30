import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SubpageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function SubpageHero({
  eyebrow,
  title,
  description,
  image,
  ctaLabel,
  ctaHref,
}: SubpageHeroProps) {
  return (
    <section className="bg-[#060d1b] p-2 sm:p-3">
      <div className="relative mx-auto min-h-[380px] sm:min-h-[430px] max-w-[1500px] overflow-hidden rounded-[22px] border border-white/10 bg-[#081225] flex items-end">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-95"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,14,32,0.82)_0%,rgba(6,14,32,0.46)_48%,rgba(6,14,32,0.08)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,14,32,0.35)_0%,transparent_28%,rgba(6,14,32,0.32)_100%)]"
        />
        <div className="relative z-10 eu-container w-full pt-32 pb-14">
          <div className="max-w-3xl space-y-4">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-[#17ace4]/35 bg-[#0b1a36]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#7dd7f7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#17ace4]" />
              {eyebrow}
            </span> */}
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {description}
            </p>
            {ctaLabel && ctaHref && (
              <div className="pt-2">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0b1930] transition hover:bg-[#17ace4] hover:text-white"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
