import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { RiArrowRightLine as ArrowRight, RiPlayCircleLine as PlayCircle } from "@remixicon/react";
import mediaImg from "@/assets/quran-learning.png";

type HomeFeatureProps = {
  id: string;
  image: string;
  imageAlt: string;
  icon: ReactNode;
  caption: string;
  captionBody: string;
  label: string;
  heading: string;
  emphasis: string;
  description: string;
  points: string[];
  to: "/media" | "/donate" | "/announcements";
  cta: string;
  imageRight?: boolean;
  illustration?: boolean;
  compactCaption?: boolean;
  grayBackground?: boolean;
};

export function HomeFeature({
  id,
  image,
  imageAlt,
  icon,
  caption,
  captionBody,
  label,
  heading,
  emphasis,
  description,
  points,
  to,
  cta,
  imageRight = false,
  illustration = false,
  compactCaption = false,
  grayBackground = false,
}: HomeFeatureProps) {
  return (
    <section
      aria-labelledby={id}
      className={
        grayBackground ? "mb-16 w-full bg-[#f7f7f7] py-12 md:mb-24 md:py-16" : "pb-16 md:pb-24"
      }
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:gap-14 lg:grid-cols-2 lg:gap-20">
        <div
          className={`relative isolate overflow-hidden rounded-2xl ${imageRight ? "lg:order-2" : ""} ${illustration && !compactCaption ? "bg-brand-cream/40 p-6 sm:p-8" : ""}`}
        >
          <img
            src={image}
            alt={imageAlt}
            width={1280}
            height={720}
            loading="lazy"
            className={
              illustration
                ? "aspect-[4/3] w-full object-contain p-2 sm:p-5"
                : "aspect-[4/3] w-full object-cover lg:aspect-[1/1]"
            }
          />
          {!illustration && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          )}
          <div
            className={
              compactCaption
                ? "mx-auto mt-3 w-full max-w-xs rounded-xl border border-brand-tan/20 bg-background px-4 py-3 text-brand-brown"
                : illustration
                  ? "mt-5 rounded-xl bg-brand-cream p-5 text-brand-brown sm:p-7"
                  : "absolute bottom-5 left-5 right-5 rounded-xl bg-brand-cream/95 p-5 text-brand-brown sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-xs sm:p-7"
            }
          >
            {icon}
            <p className={`${compactCaption ? "text-base" : "text-xl"} font-semibold`}>{caption}</p>
            <p className={`${compactCaption ? "mt-1 text-xs" : "mt-2 text-sm"} leading-relaxed`}>
              {captionBody}
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-brown">
            {label}
          </p>
          <h2 id={id} className="home-feature-heading mt-5 text-foreground">
            {heading} <span className="text-brand-brown">{emphasis}</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-foreground/80 md:text-lg">
            {description}
          </p>
          <ul className="mt-7 list-disc space-y-3 pl-5 text-base leading-relaxed text-foreground/80 marker:text-brand-brown">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link
            to={to}
            className="mt-9 inline-flex items-center gap-4 rounded-md bg-brand-cream px-7 py-4 font-semibold text-brand-brown transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-brown"
          >
            {cta}
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MediaLibraryFeature() {
  return (
    <HomeFeature
      id="media-library-heading"
      image={mediaImg}
      imageAlt="A Muslim man reading the Quran on a wooden book stand"
      illustration
      compactCaption
      icon={<PlayCircle aria-hidden="true" className="mb-2 h-5 w-5" />}
      caption="Knowledge to return to"
      captionBody="Revisit a sermon. Discover a new lesson. Keep learning at your own pace."
      label="Media Library"
      heading="Listen, learn & grow —"
      emphasis="wherever you are."
      description="Stay connected to the teachings shared at Omole Community Mosque. Explore recorded khutbahs, inspiring lectures, and educational content that bring faith into everyday life."
      points={[
        "Catch up on sermons and revisit the reminders that matter to you.",
        "Make time for reflection and share meaningful lessons with family and friends.",
      ]}
      to="/media"
      cta="Explore Media"
    />
  );
}
