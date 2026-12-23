/**
 * Photo gallery ("Life & Lab"). Images live in src/assets/gallery/.
 * Add a photo: drop the file there, then add one line below.
 * Order here = order on the page. TODO: check captions & dates.
 */
export interface GalleryItem {
  file: string; // file name in src/assets/gallery/
  caption: string;
  date?: string;
  group: 'Academic' | 'Adventures';
}

export const gallery: GalleryItem[] = [
  { file: 'icrom-2023.jpg', caption: 'ICROM 2023 — closing ceremony', date: 'Dec 2023', group: 'Academic' },
  { file: 'icrom-2023-professor.jpg', caption: 'At ICROM 2023', date: 'Dec 2023', group: 'Academic' },
  { file: 'irlab-llm-talk.jpg', caption: 'After my talk on LLM applications at IRLab', date: 'Dec 2023', group: 'Academic' },
  { file: 'irlab-yalda.jpg', caption: 'Winter birthdays & Yalda night at IRLab', date: 'Dec 2023', group: 'Academic' },
  { file: 'alamut.jpg', caption: 'Alamut mountains', group: 'Adventures' },
  { file: 'darband.jpg', caption: 'Darband trip', group: 'Adventures' },
  { file: 'national-garden.jpg', caption: 'Iran National Garden', date: 'Oct 2023', group: 'Adventures' },
  { file: 'sea-sunset.jpg', caption: 'Sunset on Hormoz', date: 'Sep 2023', group: 'Adventures' },
  { file: 'sunset-rocks.jpg', caption: 'Camping on Hormoz', group: 'Adventures' },
  { file: 'campfire.jpg', caption: 'Campfire night', date: 'Aug 2023', group: 'Adventures' },
];
