export interface Review {
  id: string;
  name: string;
  company: string;
  region: string;
  rating: number;
  text: string;
}

// Placeholder data — replaceable from admin dashboard.
export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Murod A.',
    company: 'Qurilish kompaniyasi',
    region: 'Toshkent',
    rating: 5,
    text: 'Sifat va o\'z vaqtida yetkazib berish. Katta hajmdagi buyurtmalar uchun juda qulay narxlar. Hozirgacha hamkorlik qilamiz.',
  },
  {
    id: 'r2',
    name: 'Aziz R.',
    company: 'Pudratchi',
    region: 'Farg\'ona',
    rating: 5,
    text: 'Armatura sifati yuqori, hujjatlar to\'liq. Ishlab chiqaruvchidan to\'g\'ridan-to\'g\'ri xarid qilish juda qulay.',
  },
  {
    id: 'r3',
    name: 'Jasur T.',
    company: 'Developer',
    region: 'Samarqand',
    rating: 4,
    text: 'Diameterlar bo\'yicha tanlov keng, omborda doim mavjud. Mijozlar bilan ishlash professional darajada.',
  },
  {
    id: 'r4',
    name: 'Bekzod K.',
    company: 'Quruvchi',
    region: 'Andijon',
    rating: 5,
    text: 'Uy qurilishi uchun armatura oldim. Sifat va narx nisbati juda yaxshi. Tavsiya qilaman.',
  },
  {
    id: 'r5',
    name: 'Sherzod N.',
    company: 'Ulgurji xaridor',
    region: 'Buxoro',
    rating: 5,
    text: 'Katta hajmdagi ulgurji buyurtmalar uchun ishonchli yetkazib beruvchi. Narxlar barqaror, sifat barqaror.',
  },
];
