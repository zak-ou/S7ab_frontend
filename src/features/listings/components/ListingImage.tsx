import Image from "next/image";
import type { ImageSource } from "@/types/images";

export function ListingImage({ image }: { image?: ImageSource }) {
  return (
    <div className="relative grid aspect-video w-full place-items-center overflow-hidden border-b border-stone-200 bg-stone-100">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          unoptimized={image.unoptimized}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) 368px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <span className="text-sm font-medium text-stone-600">Photo indisponible</span>
      )}
    </div>
  );
}
