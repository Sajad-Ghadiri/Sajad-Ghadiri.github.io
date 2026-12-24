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
  group: 'Academic' | 'Life' | 'Adventures';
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
  // Out of the lab — pinned first (Sajad's choice): Kalhor, Nuremberg, Venice, Yalda nights
  { file: 'kayhan-kalhor-concert.jpg', caption: 'Meeting master kamancheh player Kayhan Kalhor after his concert', date: 'Dec 2026', group: 'Life' }, // exif 10 Dec 2026
  { file: 'nuremberg-christmas-market-friends.jpg', caption: 'Nuremberg Christmas market with friends', date: 'Dec 2025', group: 'Life' }, // exif 20 Dec 2025 (file name said 2026)
  { file: 'rainy-venice-friends.jpg', caption: 'A rainy day in Venice with friends', date: 'Nov 2026', group: 'Life' }, // exif 22 Nov 2026
  { file: 'yalda-night-2026.jpg', caption: 'Yalda Night, the Persian winter-solstice celebration', date: 'Dec 2026', group: 'Life' }, // exif 19 Dec 2026
  { file: 'yalda-night-2025.jpg', caption: 'Yalda Night', date: 'Dec 2025', group: 'Life' }, // exif 21 Dec 2025
  { file: 'padova-christmas-market.jpg', caption: 'Christmas market in Padova', date: 'Nov 2026', group: 'Life' }, // exif 21 Nov 2026
  { file: 'milano-castello-friends.jpg', caption: 'With friends by the Castello Sforzesco, Milan', date: 'Nov 2026', group: 'Life' }, // exif 17 Nov 2026
  { file: 'iranian-tea-evening-friends.jpg', caption: 'Persian tea evening with friends: tea, dates and sweets', date: 'Nov 2026', group: 'Life' }, // exif 14 Nov 2026
  { file: 'mercedes-benz-museum-stuttgart.jpg', caption: 'Mercedes-Benz Museum, Stuttgart', date: 'Dec 2025', group: 'Life' }, // exif 23 Dec 2025
  { file: 'darband.jpg', caption: 'Darband trip', date: 'May 2023', group: 'Adventures' }, // exif 16 May 2023
  { file: 'sunset-rocks.jpg', caption: 'Camping on Hormoz Island', date: 'Mar 2023', group: 'Adventures' }, // exif 15 Mar 2023
  { file: 'sea-sunset.jpg', caption: 'Sunset on Hormoz', group: 'Adventures' }, // TODO: same Mar 2023 trip?
  { file: 'alamut.jpg', caption: 'Alamut mountains', group: 'Adventures' }, // TODO: date
  { file: 'national-garden.jpg', caption: 'Iran National Garden', group: 'Adventures' }, // TODO: date
  { file: 'campfire.jpg', caption: 'Campfire night', group: 'Adventures' }, // TODO: date
];
