// 3 Official Artist Photos for Waranrat K. — "ถ้าเธอยังไม่ลืม" Official Debut Album
import { ARTIST_PHOTOS } from './images';

export interface PresetSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  url: string;
}

export const DEFAULT_SLIDES_PRESETS: PresetSlide[] = [
  {
    id: 'slide-1',
    title: 'แทร็ก 01 • ถ้าเธอยังไม่ลืม',
    subtitle: 'Track 01 ✦ If You Haven\'t Forgotten (Debut Title Track)',
    description: 'โปสเตอร์เดบิวต์อัลบั้มอย่างเป็นทางการ ธีม Dreamy Soul Pop ท่ามกลางแสงไฟเมืองยามค่ำคืน',
    tag: 'แทร็ก 01 • Official Banner',
    url: ARTIST_PHOTOS[0].url
  },
  {
    id: 'slide-2',
    title: 'แทร็ก 02 • อย่ามองแบบนั้น',
    subtitle: 'Track 02 ✦ Don\'t Look At Me Like That (Studio Cover)',
    description: 'ภาพหน้าปกเดบิวต์อัลบั้มในสตูดิโอ ลุคเรียบหรูงดงามสไตล์ Solo Artist',
    tag: 'แทร็ก 02 • Studio Cover',
    url: ARTIST_PHOTOS[1].url
  },
  {
    id: 'slide-3',
    title: 'แทร็ก 03 • ใจกลัว...แต่ยังรัก',
    subtitle: 'Track 03 ✦ Afraid Heart... Still In Love (Night Skyline)',
    description: 'บรรยากาศแสงสีเมืองยามค่ำคืนกับลุคเสน่ห์อันน่าหลงใหล ถ่ายทอดความรู้สึกซึ้งตรึงใจ',
    tag: 'แทร็ก 03 • Night Skyline',
    url: ARTIST_PHOTOS[2].url
  }
];

