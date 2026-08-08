export interface Certificate {
  id: string;
  title: string;
  type: string;
}

export const CERTIFICATES: Certificate[] = [
  { id: 'c1', title: 'O\'zSt 741:2009', type: 'Sifat sertifikati' },
  { id: 'c2', title: 'ISO 9001', type: 'Sifat menejmenti' },
  { id: 'c3', title: 'Laboratoriya', type: 'Sinov hisoboti' },
  { id: 'c4', title: 'Texnik shartnoma', type: 'Mahsulot spetsifikatsiyasi' },
];
