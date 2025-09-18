const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Kiri */}
        <p className="text-sm">
          © {new Date().getFullYear()} Prediksi Harga Kost. All rights reserved.
        </p>

        {/* Tengah */}
        <p className="text-sm mt-2 md:mt-0">
          Dibuat untuk Tugas Akhir Mata Kuliah <span className="font-semibold">Kecerdasan Buatan</span>
        </p>

        {/* Kanan */}
        <p className="text-sm mt-2 md:mt-0">
          Universitas Bina Sarana Informatika
        </p>
      </div>
    </footer>
  );
};

export default Footer;
