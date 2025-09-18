import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-16 bg-gray-100 min-h-screen">
      {/* Judul */}
      <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
        Prediksi Harga Sewa Kost Bulanan
      </h1>

      {/* Deskripsi */}
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed">
        Aplikasi ini membantu calon penyewa dan pemilik kost untuk mengetahui
        estimasi harga sewa kost bulanan berdasarkan{" "}
        <span className="font-semibold">luas kamar</span>,{" "}
        <span className="font-semibold">fasilitas</span>, dan{" "}
        <span className="font-semibold">jarak ke pusat kota/kampus</span>.
        <br />
        Dibangun menggunakan algoritma{" "}
        <span className="font-semibold">Regresi Linier</span>.
      </p>

      {/* Tombol ke Prediksi */}
      <Link
        to="/prediction"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition text-lg font-medium shadow-md"
      >
        Mulai Prediksi
      </Link>
    </div>
  );
};

export default Home;
