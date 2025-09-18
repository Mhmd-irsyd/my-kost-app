const About = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <div className="flex-grow max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6 text-center">Tentang Aplikasi</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Aplikasi ini dibuat sebagai prototype untuk memprediksi harga sewa kost
          bulanan menggunakan <span className="font-semibold">Algoritma Regresi Linier</span>. 
          Konsepnya sederhana: pengguna memasukkan data seperti luas kamar, 
          fasilitas (AC, kamar mandi dalam, WiFi), dan jarak ke pusat kota atau kampus. 
          Sistem kemudian memberikan estimasi harga sewa yang wajar.
        </p>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Proyek ini disusun dalam rangka memenuhi tugas akhir mata kuliah{" "}
          <span className="font-semibold">Kecerdasan Buatan</span> di Universitas 
          Bina Sarana Informatika. Tujuan utama dari aplikasi ini adalah 
          memperlihatkan bagaimana konsep <span className="italic">machine learning</span> 
          dapat diimplementasikan dalam kehidupan sehari-hari, khususnya di bidang properti.
        </p>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Aplikasi ini hanya merupakan prototype sederhana. 
          Model regresi linier yang digunakan tidak melibatkan pelatihan data real, 
          melainkan simulasi berbasis variabel input. Namun, pengembangan lebih lanjut 
          dapat dilakukan dengan mengintegrasikan dataset nyata untuk meningkatkan akurasi.
        </p>

        <div className="mt-8 bg-white shadow-md p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Identitas Penulis</h3>
          <p className="text-gray-700">Nama: <span className="font-medium">Salsa Sabrina Putri Diva</span></p>
          <p className="text-gray-700">NIM: <span className="font-medium">17215073</span></p>
          <p className="text-gray-700">Program Studi: Teknologi Informasi</p>
          <p className="text-gray-700">Universitas Bina Sarana Informatika</p>
          <p className="text-gray-700">Tahun: 2025</p>
        </div>
      </div>
    </div>
  );
};

export default About;
