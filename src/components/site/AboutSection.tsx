import {
  RiBookOpenLine,
  RiCalendarEventLine,
  RiPresentationLine,
  RiMoonClearLine,
  RiGroupLine,
} from "@remixicon/react";

const activities = [
  { icon: RiCalendarEventLine, text: "Daily prayers and Friday sermons" },
  { icon: RiPresentationLine, text: "Islamic lectures and seminars" },
  { icon: RiBookOpenLine, text: "Quran recitation competitions" },
  { icon: RiMoonClearLine, text: "Ramadan programs and iftar gatherings" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="mx-auto grid max-w-7xl scroll-mt-8 gap-10 px-6 pb-16 md:pb-24 lg:grid-cols-2 lg:items-center lg:gap-20"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-brown">
          About Us
        </p>
        <h2 id="about-heading" className="home-feature-heading mt-5 text-foreground">
          Muslim Community in <span className="text-brand-brown">Omole Phase 1</span>
        </h2>
        <p className="mt-6 text-base leading-relaxed text-foreground/80 md:text-lg">
          The Muslim community in Omole Phase 1 is diverse and active, with various Islamic
          organizations and groups. These groups often organize Islamic lectures, Quran recitation
          competitions, and other community events to promote Islamic values and unity.
        </p>
        <div className="mt-6 flex items-start gap-3 text-brand-brown">
          <RiGroupLine aria-hidden="true" className="mt-1 h-5 w-5 shrink-0" />
          <p className="text-base leading-relaxed">
            These activities foster a sense of community and spiritual growth among Muslims in Omole
            Phase 1.
          </p>
        </div>
      </div>
      <div className="rounded-2xl bg-brand-cream/60 p-6 sm:p-8">
        <h3 className="font-semibold text-brand-brown">Community Activities</h3>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          Some common activities in these mosques include:
        </p>
        <ul className="mt-6 divide-y divide-brand-tan/20">
          {activities.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-4 py-5 first:pt-0 last:pb-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-brand-brown">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <span className="text-sm font-medium leading-relaxed sm:text-base">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
