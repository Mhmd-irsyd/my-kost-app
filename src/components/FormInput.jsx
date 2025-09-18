// FormInput.jsx
import { useState } from "react";
import { useHistoryContext } from "../context/HistoryContext";
import { predictPrice } from "../utils/PredictPrice";

const FormInput = ({ setResult }) => {
  const [luas, setLuas] = useState("");
  const [ac, setAc] = useState(false);
  const [kmDalam, setKmDalam] = useState(false);
  const [wifi, setWifi] = useState(false);
  const [jarak, setJarak] = useState("");
  const [listrik, setListrik] = useState(900);
  const [lantai, setLantai] = useState(1);
  const [parkir, setParkir] = useState(false);
  const [security, setSecurity] = useState(false);
  const [selectedModel, setSelectedModel] = useState("linear");

  const { addToHistory } = useHistoryContext();

  const handleSubmit = (e) => {
    e.preventDefault();

    const inputData = {
      luas: Number(luas),
      ac,
      kmDalam,
      wifi,
      jarak: Number(jarak),
      listrik: Number(listrik),
      lantai: Number(lantai),
      parkir,
      security,
    };

    // Predict mengembalikan angka, bukan objek
    const prediction = predictPrice(inputData);

    // Set result ke angka
    setResult(prediction);

    // Simpan history lengkap, result tetap angka
    addToHistory({ ...inputData, result: prediction, model: selectedModel });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md mx-auto space-y-4"
    >
      <h3 className="text-lg font-semibold text-center mb-4">
        Masukkan Detail Kost
      </h3>

      {/* Model Selector */}
      <div>
        <label className="block text-gray-700 mb-1 font-semibold">
          Pilih Model Prediksi
        </label>
        <select
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value="linear">Regresi Linier</option>
          <option value="tree">Decision Tree</option>
          <option value="forest">Random Forest</option>
          <option value="svr">Support Vector Regression (SVR)</option>
        </select>
      </div>

      {/* Luas */}
      <div>
        <label className="block text-gray-700 mb-1">Luas Kamar (m²)</label>
        <input
          type="number"
          value={luas}
          onChange={(e) => setLuas(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          required
        />
      </div>

      {/* Jarak */}
      <div>
        <label className="block text-gray-700 mb-1">
          Jarak ke Kampus/Pusat Kota (km)
        </label>
        <input
          type="number"
          value={jarak}
          onChange={(e) => setJarak(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          required
        />
      </div>

      {/* Fasilitas */}
      <div className="flex items-center space-x-3">
        <input type="checkbox" checked={ac} onChange={(e) => setAc(e.target.checked)} />
        <label>AC</label>
      </div>
      <div className="flex items-center space-x-3">
        <input type="checkbox" checked={kmDalam} onChange={(e) => setKmDalam(e.target.checked)} />
        <label>Kamar Mandi Dalam</label>
      </div>
      <div className="flex items-center space-x-3">
        <input type="checkbox" checked={wifi} onChange={(e) => setWifi(e.target.checked)} />
        <label>WiFi</label>
      </div>
      <div className="flex items-center space-x-3">
        <input type="checkbox" checked={parkir} onChange={(e) => setParkir(e.target.checked)} />
        <label>Parkir</label>
      </div>
      <div className="flex items-center space-x-3">
        <input type="checkbox" checked={security} onChange={(e) => setSecurity(e.target.checked)} />
        <label>Security</label>
      </div>

      {/* Listrik */}
      <div>
        <label className="block text-gray-700 mb-1">Daya Listrik (Watt)</label>
        <select
          value={listrik}
          onChange={(e) => setListrik(Number(e.target.value))}
          className="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value={900}>900W</option>
          <option value={1300}>1300W</option>
          <option value={2200}>2200W</option>
        </select>
      </div>

      {/* Lantai */}
      <div>
        <label className="block text-gray-700 mb-1">Lantai</label>
        <input
          type="number"
          value={lantai}
          onChange={(e) => setLantai(Number(e.target.value))}
          min={1}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Prediksi Harga
      </button>
    </form>
  );
};

export default FormInput;
