import SectionGeneral from "../general/SectionGeneral";
import GalleryMotion from "./GalleryMotion";

type GalleryImg = {
  id: number;
  description: string;
  asset: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
};

async function fetchGallery(): Promise<GalleryImg[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/gallery`);

    if (!response.ok) return [];

    const img: GalleryImg[] = await response.json();
    return img.slice(0, 7);
  } catch (error) {
    console.error("Could not fetch gallery:", error);

    return [];
  }
}

async function GalleryCard() {
  const gallery = await fetchGallery();

  const images = gallery.map((img) => ({
    src: `${process.env.NEXT_PUBLIC_API_URL}${img.asset.url}`,
    alt: img.asset.alt,
    width: img.asset.width,
    height: img.asset.height,
    title: img.description,
    text: img.asset.alt,
  }));

  return (
    <SectionGeneral title="Night Club Gallery">
      <div className="flex full-bleed flex-wrap overflow-hidden">
        {gallery.map((img, i) => (
          <GalleryMotion
            key={img.id}
            className="relative h-48 grow basis-1/2 md:h-60 md:basis-1/4"
            images={images}
            index={i}
          />
        ))}
      </div>
    </SectionGeneral>
  );
}

export default GalleryCard;
