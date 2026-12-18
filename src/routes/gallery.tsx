import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import ImageGallery from "@/components/ui/image-gallery";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery — OMC Portal" },
      {
        name: "description",
        content: "Explore moments of faith, unity, and community at Omole Community Mosque.",
      },
    ],
  }),
});

function GalleryPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-6 pb-14 pt-6 text-center md:pt-14">
        <h1 className="font-display text-4xl font-bold text-brand-brown md:text-5xl">
          Mosque Gallery
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-brand-brown/80">
          Explore moments of faith, unity, and community through our gallery, showcasing our mosque,
          religious gatherings, special events, and memorable experiences.
        </p>
      </section>

      <section className="pb-20">
        <ImageGallery />
      </section>
    </SiteLayout>
  );
}
