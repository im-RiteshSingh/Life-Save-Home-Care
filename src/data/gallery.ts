export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

// Add only owner-supplied photos with permission from every identifiable person.
// Never publish medical records, names or other sensitive patient details.
export const galleryPhotos: GalleryPhoto[] = [];