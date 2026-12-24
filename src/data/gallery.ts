/**
 * Photo gallery ("Life & Lab"). Images live in src/assets/gallery/ (JPG/PNG/WebP — not HEIC).
 * Add a photo: drop the file there, then add one line below. Order here = order on the page (newest first).
 * Dates: "exif" = read from the camera metadata; others are confirmed by Sajad or left out.
 */
export interface GalleryItem {
  file: string; // file name in src/assets/gallery/
  caption: string;
  date?: string;
  link?: { text: string; url: string }; // optional: turns `text` (must appear in caption) into a hyperlink
  group: 'Academic' | 'Adventures';
}

export const gallery: GalleryItem[] = [
  { file: 'mako-1.jpg', caption: 'Medical robotics visit at ab medica: live demo of the Stryker Mako robotic arm for knee replacement', date: 'Dec 2026', group: 'Academic' }, // exif 16 Dec 2026
  { file: 'mako-2.jpg', caption: 'Mako’s optical tracking camera and surgical planning screen', date: 'Dec 2026', group: 'Academic' }, // exif 16 Dec 2026
  { file: 'symani-da-vinci-robotic-surgery-arm.jpg', caption: 'Robotic surgery arms (Symani, da Vinci) on a training model', date: 'Dec 2026', group: 'Academic' }, // exif 16 Dec 2026
  { file: 'ab-medica-helmets.jpg', caption: 'ab medica’s Helmate wearable EEG headsets', date: 'Dec 2026', group: 'Academic' }, // exif 16 Dec 2026
  { file: 'iit-group-photo.jpg', caption: 'IIT visit with the Automation Engineering Association (AEA) of Politecnico di Milano', link: { text: 'Automation Engineering Association (AEA)', url: 'https://www.aeapolimi.it/' }, date: 'Dec 2026', group: 'Academic' }, // same visit; no exif (messenger copy)
  { file: 'icub-robot-iit.jpg', caption: 'Meeting the iCub humanoid robot at IIT', date: 'Dec 2026', group: 'Academic' }, // exif 15 Dec 2026
  { file: 'iit-dls-quadruped.jpg', caption: 'Lab visit: Dynamic Legged Systems lab, IIT', date: 'Dec 2026', group: 'Academic' }, // exif 15 Dec 2026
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
