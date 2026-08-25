// Waranrat K. Official Photo Assets - 3 Slide Photos
import slide01 from '../assets/images/slide_01.jpg';
import slide02 from '../assets/images/slide_02.jpg';
import slide03 from '../assets/images/slide_03.jpg';

export const ARTIST_PHOTOS = [
  {
    id: 'photo-1',
    url: slide01 || '/images/slide_01.jpg',
    fallbackUrl: '/images/slide_01.jpg',
    title: 'Debut Album Official Banner',
    caption: 'ภาพที่ 1 • โปสเตอร์เดบิวต์อัลบั้มอย่างเป็นทางการ ธีม Dreamy Soul Pop ท่ามกลางแสงไฟเมืองยามค่ำคืน (ถ้าเธอยังไม่ลืม)',
    tag: 'ภาพที่ 1 • Official Banner'
  },
  {
    id: 'photo-2',
    url: slide02 || '/images/slide_02.jpg',
    fallbackUrl: '/images/slide_02.jpg',
    title: 'Solo Artist Studio Cover',
    caption: 'ภาพที่ 2 • ภาพหน้าปกเดบิวต์อัลบั้มในสตูดิโอ ลุคเรียบหรูงดงามสไตล์ Solo Artist (อย่ามองแบบนั้น)',
    tag: 'ภาพที่ 2 • Studio Cover'
  },
  {
    id: 'photo-3',
    url: slide03 || '/images/slide_03.jpg',
    fallbackUrl: '/images/slide_03.jpg',
    title: 'Night City Atmosphere Banner',
    caption: 'ภาพที่ 3 • บรรยากาศแสงสีเมืองยามค่ำคืนกับลุคเสน่ห์อันน่าหลงใหล (ใจกลัว...แต่ยังรัก)',
    tag: 'ภาพที่ 3 • Night Skyline'
  }
];

export const IMAGES = {
  bandLogo: slide01 || '/images/slide_01.jpg',
  heroBanner: slide03 || '/images/slide_03.jpg',
  albumCover: slide01 || '/images/slide_01.jpg',
  winPortrait: slide01 || '/images/slide_01.jpg',
  nightPortrait: slide01 || '/images/slide_01.jpg',
  tenPortrait: slide02 || '/images/slide_02.jpg',
  tigerPortrait: slide03 || '/images/slide_03.jpg',
  monaPortrait: slide02 || '/images/slide_02.jpg',
  photo1: slide01 || '/images/slide_01.jpg',
  photo2: slide02 || '/images/slide_02.jpg',
  photo3: slide03 || '/images/slide_03.jpg',
  bandSilhouette: slide03 || '/images/slide_03.jpg',
  
  // Official Photo Gallery (3 Official Slides)
  gallery: ARTIST_PHOTOS.map((p, idx) => ({
    id: `g${idx + 1}`,
    title: p.title,
    category: "Waranrat K. Official",
    url: p.url,
    caption: p.caption
  }))
};

