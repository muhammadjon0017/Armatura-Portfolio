export interface Region {
  id: string;
  nameUz: string;
  nameRu: string;
  nameEn: string;
  x: number; // percent position on map
  y: number;
  isFactory?: boolean;
}

export const REGIONS: Region[] = [
  { id: 'qoraqalpog', nameUz: "Qoraqalpog'iston", nameRu: 'Каракалпакстан', nameEn: 'Karakalpakstan', x: 18, y: 10 },
  { id: 'xorazm', nameUz: 'Xorazm', nameRu: 'Хорезм', nameEn: 'Khorezm', x: 24, y: 22 },
  { id: 'buxoro', nameUz: 'Buxoro', nameRu: 'Бухара', nameEn: 'Bukhara', x: 34, y: 34 },
  { id: 'navoiy', nameUz: 'Navoiy', nameRu: 'Навои', nameEn: 'Navoi', x: 48, y: 30 },
  { id: 'samarqand', nameUz: 'Samarqand', nameRu: 'Самарканд', nameEn: 'Samarkand', x: 58, y: 38 },
  { id: 'jizzax', nameUz: 'Jizzax', nameRu: 'Джизак', nameEn: 'Jizzakh', x: 66, y: 32 },
  { id: 'sirdaryo', nameUz: 'Sirdaryo', nameRu: 'Сырдарья', nameEn: 'Syrdarya', x: 70, y: 26 },
  { id: 'toshkent', nameUz: 'Toshkent', nameRu: 'Ташкент', nameEn: 'Tashkent', x: 76, y: 24 },
  { id: 'toshkent_sh', nameUz: 'Toshkent shahri', nameRu: 'г. Ташкент', nameEn: 'Tashkent city', x: 80, y: 30 },
  { id: 'fargona', nameUz: "Farg'ona", nameRu: 'Фергана', nameEn: 'Fergana', x: 82, y: 44 },
  { id: 'andijon', nameUz: 'Andijon', nameRu: 'Андижан', nameEn: 'Andijan', x: 88, y: 50 },
  { id: 'namangan', nameUz: 'Namangan', nameRu: 'Наманган', nameEn: 'Namangan', x: 78, y: 50, isFactory: true },
  { id: 'qashqadaryo', nameUz: 'Qashqadaryo', nameRu: 'Кашкадарья', nameEn: 'Kashkadarya', x: 52, y: 52 },
  { id: 'surxondaryo', nameUz: 'Surxondaryo', nameRu: 'Сурхандарья', nameEn: 'Surkhandarya', x: 62, y: 62 },
];

export const REGION_VIEWBOX = {
  width: 100,
  height: 72,
};
