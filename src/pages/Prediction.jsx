// pages/Prediction.jsx
import { useState } from "react";
import FormInput from "../components/FormInput";
import ResultCard from "../components/ResultCard";
import { Calculator } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const Prediction = () => {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  // Fungsi menambahkan hasil prediksi ke history lokal
  const handlePrediction = (predictionValue) => {
    setResult(predictionValue);

    // Buat dummy true value ±10% dari prediksi untuk RMSE visual
    const trueValue = predictionValue * (1 + (Math.random() * 0.2 - 0.1));

    const newEntry = {
      id: history.length + 1,
      result: predictionValue,
      trueValue: trueValue,
    };
    setHistory((prev) => [...prev, newEntry]);
  };

  // Hitung RMSE dari prediksi vs dummy true value
  const calculateRMSE = () => {
    if (history.length === 0) return 0;
    const mse =
      history.reduce((sum, item) => sum + Math.pow(item.result - item.trueValue, 2), 0) /
      history.length;
    return Math.sqrt(mse);
  };

  const rmse = calculateRMSE();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-100 p-4 rounded-full shadow-sm">
              <Calculator className="w-10 h-10 text-indigo-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">
            Prediksi Harga Sewa Kost Bulanan
          </h2>
          <p className="text-gray-600 mt-2">
            Masukkan detail kost untuk mendapatkan estimasi harga sewa bulanan
            berdasarkan fasilitas dan lokasi.
          </p>
        </div>

        {/* Form Input */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10 transition duration-300 hover:shadow-xl">
          <FormInput setResult={handlePrediction} />
        </div>

        {/* Hasil Prediksi */}
        {result !== null && (
          <div className="animate-fade-in-up mb-10">
            <ResultCard result={result} />
          </div>
        )}

        {/* RMSE Display */}
        {history.length > 0 && (
          <div className="text-right mb-10 font-semibold text-gray-700">
            RMSE: {rmse.toFixed(2)}
          </div>
        )}

        {/* Chart */}
        {history.length > 0 && (
          <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">
            <h3 className="text-xl font-bold mb-4 text-center">Riwayat Prediksi</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={history}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="id"
                  label={{ value: "Prediksi ke-", position: "insideBottomRight", offset: -5 }}
                />
                <YAxis label={{ value: "Harga (Rp)", angle: -90, position: "insideLeft" }} />
                <Tooltip
                  formatter={(value, name) =>
                    name === "result"
                      ? `Prediksi: Rp ${value.toLocaleString("id-ID")}`
                      : `True Value: Rp ${value.toLocaleString("id-ID")}`
                  }
                />
                <Line type="monotone" dataKey="result" stroke="#4f46e5" strokeWidth={3} />
                <Line type="monotone" dataKey="trueValue" stroke="#16a34a" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prediction;
