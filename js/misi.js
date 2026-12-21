const titik2 = {
  id: 0,
  nama: "Contoh uji coba",
  soal: "Berapa luas persegi dengan sisi 4 m?",
  jawaban: 16,
  petunjuk: "Luas persegi = sisi × sisi"
};

function cekJawabanTitik2(input) {
  if (Number(input) === titik2.jawaban) {
    return { benar: true, pesan: "Benar!" };
  }
  return { benar: false, pesan: "Belum tepat. " + titik2.petunjuk };
}