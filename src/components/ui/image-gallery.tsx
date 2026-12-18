import mosque from "@/assets/omole-mosque.jpeg";
import mosque1 from "@/assets/omole-mosque1.jpeg";
import mosque2 from "@/assets/omole-mosque2.jpeg";
import mosque3 from "@/assets/omole-mosque3.jpeg";

const images = [mosque, mosque1, mosque2, mosque3];

export default function ImageGallery() {
  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-3 px-6 sm:grid-cols-3 md:flex md:h-[400px] md:items-center">
      {images.map((src, idx) => (
        <div
          key={src}
          className="group relative h-[200px] overflow-hidden rounded-xl transition-all duration-500 md:h-full md:min-w-0 md:flex-1 md:hover:flex-[3]"
        >
          <img
            src={src}
            alt={`Mosque gallery ${idx + 1}`}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        </div>
      ))}
    </div>
  );
}
