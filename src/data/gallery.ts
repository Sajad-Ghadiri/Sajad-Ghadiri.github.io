/**
 * Photo gallery ("Life & Lab"). Images live in src/assets/gallery/ (JPG/PNG/WebP — not HEIC).
 * Add a photo: drop the file there, then add one line below. Order here = order on the page (newest first).
 * Dates: "exif" = read from the camera metadata; others are confirmed by Sajad or left out.
 */
export interface GalleryItem {
  file: string; // file name in src/assets/gallery/
  caption: string;
  date?: string;
  group: 'Academic' | 'Adventures';
}

export const gallery: GalleryItem[] = [
  { file: 'iit-dls-quadruped.jpg', caption: 'Quadruped robot at the Dynamic Legged Systems lab, IIT', date: 'Dec 2026', group: 'Academic' }, // exif 15 Dec 2026 — TODO: confirm caption
  { file: 'icrom-2023-professor.jpg', caption: 'At ICROM 2023', date: 'Dec 2023', group: 'Academic' }, // exif 21 Dec 2023
  { file: 'icrom-2023.jpg', caption: 'ICROM 2023 — closing ceremony', date: 'Dec 2023', group: 'Academic' }, // exif 17 Dec 2023
  { file: 'inrolab-llm-talk.jpg', caption: 'After my talk on LLM applications at InRoLab', date: 'Dec 2023', group: 'Academic' }, // slides dated 14 Dec 2023
  { file: 'inrolab-yalda.jpg', caption: 'Winter birthdays & Yalda night at InRoLab', group: 'Academic' }, // TODO: year?
  { file: 'darband.jpg', caption: 'Darband trip', date: 'May 2023', group: 'Adventures' }, // exif 16 May 2023
  { file: 'sunset-rocks.jpg', caption: 'Camping on Hormoz Island', date: 'Mar 2023', group: 'Adventures' }, // exif 15 Mar 2023
  { file: 'sea-sunset.jpg', caption: 'Sunset on Hormoz', group: 'Adventures' }, // TODO: same Mar 2023 trip?
  { file: 'alamut.jpg', caption: 'Alamut mountains', group: 'Adventures' }, // TODO: date
  { file: 'national-garden.jpg', caption: 'Iran National Garden', group: 'Adventures' }, // TODO: date
  { file: 'campfire.jpg', caption: 'Campfire night', group: 'Adventures' }, // TODO: date
];
