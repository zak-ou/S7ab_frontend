import type { ImageSource } from "@/types/images";

export interface ListingPhoto { id: string; displayOrder: number }

export function listingPhoto(listingId: string, photo: ListingPhoto, alt: string): ImageSource {
  return {
    src: `/listing-photos/${listingId}/${photo.id}`, alt, width: 960, height: 540, unoptimized: true,
  };
}
