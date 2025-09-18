// ResultCard.jsx
import { Tag } from "lucide-react";

const ResultCard = ({ result }) => {
  if (result === null || result === undefined) return null; // pastikan result valid

  // Tentukan kategori harga
  let kategori = "";
  let kategoriColor = "";
  let bgColor = "";

  if (result < 1000000) {
    kategori = "Murah";
    kategoriColor = "text-green-700";
    bgColor = "bg-green-50";
  } else if (result >= 1000000 && result <= 2000000) {
    kategori = "Wajar";
    kategoriColor = "text-blue-700";
    bgColor = "bg-blue-50";
  } else {
    kategori = "Mahal";
    kategoriColor = "text-red-700";
    bgColor = "bg-red-50";
  }

  return (
    <div
      className={`mt-6 w-full max-w-md mx-auto rounded-2xl shadow-lg p-6 text-center animate-fade-in-up ${bgColor} transition transform hover:scale-105`}
    >
      {/* Header */}
      <div className="flex items-center justify-center mb-4">
        <Tag className={`w-8 h-8 ${kategoriColor}`} />
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">Estimasi Harga Sewa</h3>

      {/* Harga */}
      <p className="text-3xl font-extrabold text-gray-900">
        Rp {Number(result).toLocaleString("id-ID")} {/* pastikan result angka */}
      </p>

      {/* Kategori */}
      <p className={`mt-2 text-lg font-semibold ${kategoriColor}`}>{kategori}</p>

      {/* Note */}
      <p className="text-gray-500 text-sm mt-3">
        *Estimasi berdasarkan variabel input yang dimasukkan
      </p>
    </div>
  );
};

export default ResultCard;
