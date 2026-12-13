// Data misi titik 2: Bedengan tanaman hias
const titik2 = {
  id: 2,
  nama: "Bedengan tanaman hias depan gerbang",
  informasi: "Bedengan tanaman hias di depan gerbang yang ditata rapi. Tanaman di sini menambah warna di area masuk kawasan.",
  tujuanBerikutnya: 3,
  arahAwal: 90,
  bentuk: "Jajar genjang",
  soal: "Bedengan tanaman hias berbentuk jajar genjang dengan alas 8 m dan tinggi 3 m. Hitunglah luas bedengan tersebut!",
  jawaban: 24,
  satuan: "m²",
  petunjuk: "Gunakan rumus luas jajar genjang: L = alas × tinggi"
};

// Cek jawaban pengguna
function cekJawabanTitik2(input) {
  if (Number(input) === titik2.jawaban) {
    return { benar: true, pesan: "Benar! Titik berikutnya terbuka." };
  }
  return { benar: false, pesan: "Belum tepat. " + titik2.petunjuk };
}