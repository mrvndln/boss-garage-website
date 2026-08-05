export interface GalleryCategory {
  id: string;
  label: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  vehicle: string;
  image: string;
}
