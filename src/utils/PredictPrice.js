// utils/PredictPrice.js

export const predictPrice = ({
  luas,
  ac,
  kmDalam,
  wifi,
  jarak,
  listrik = 900,
  lantai = 1,
  parkir = false,
  security = false
}) => {
  let base = 500000; // harga dasar

  // Faktor luas
  base += luas * 20000;

  // Faktor fasilitas
  if (ac) base += 300000;
  if (kmDalam) base += 250000;
  if (wifi) base += 100000;

  // Faktor jarak (semakin jauh, harga turun)
  base -= jarak * 50000;

  // Faktor listrik
  if (listrik === 1300) base += 100000;
  else if (listrik === 2200) base += 200000;

  // Faktor lantai
  if (lantai > 1) base += (lantai - 1) * 50000;

  // Fasilitas tambahan
  if (parkir) base += 150000;
  if (security) base += 200000;

  // Pastikan hasil minimal 0 dan bulatkan
  const result = base < 0 ? 0 : Math.round(base);

  // **Hanya kembalikan angka** untuk dipakai ResultCard
  return result;
};
