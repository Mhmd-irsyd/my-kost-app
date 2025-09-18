// HistoryTable.jsx
const HistoryTable = ({ history, clearHistory, loading, rmse }) => {
  // Loading state
  if (loading) {
    return (
      <p className="text-gray-600 text-center mt-6">
        Memuat data riwayat...
      </p>
    );
  }

  // Empty state
  if (!loading && history.length === 0) {
    return (
      <p className="text-gray-600 text-center mt-6">
        Belum ada riwayat prediksi.
      </p>
    );
  }

  return (
    <div className="mt-6">
      {/* Desktop version */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2">No</th>
              <th className="px-4 py-2">Luas (m²)</th>
              <th className="px-4 py-2">AC</th>
              <th className="px-4 py-2">KM Dalam</th>
              <th className="px-4 py-2">WiFi</th>
              <th className="px-4 py-2">Parkir</th>
              <th className="px-4 py-2">Security</th>
              <th className="px-4 py-2">Jarak (km)</th>
              <th className="px-4 py-2">Listrik (W)</th>
              <th className="px-4 py-2">Lantai</th>
              <th className="px-4 py-2">Harga Prediksi</th>
              <th className="px-4 py-2">Model</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, index) => (
              <tr
                key={index}
                className="border-t text-center hover:bg-gray-50 transition"
              >
                <td className="px-4 py-2">{index + 1}</td>
                <td className="px-4 py-2">{item.luas}</td>
                <td className="px-4 py-2">{item.ac ? "Ya" : "Tidak"}</td>
                <td className="px-4 py-2">{item.kmDalam ? "Ya" : "Tidak"}</td>
                <td className="px-4 py-2">{item.wifi ? "Ya" : "Tidak"}</td>
                <td className="px-4 py-2">{item.parkir ? "Ya" : "Tidak"}</td>
                <td className="px-4 py-2">{item.security ? "Ya" : "Tidak"}</td>
                <td className="px-4 py-2">{item.jarak}</td>
                <td className="px-4 py-2">{item.listrik}</td>
                <td className="px-4 py-2">{item.lantai}</td>
                <td className="px-4 py-2 font-semibold text-green-600">
                  Rp {typeof item.result === "number" ? item.result.toLocaleString("id-ID") : "-"}
                </td>
                <td className="px-4 py-2">{item.model}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* RMSE display */}
        {rmse !== undefined && (
          <div className="mt-4 text-right font-semibold">
            RMSE: {rmse.toFixed(2)}
          </div>
        )}
      </div>

      {/* Mobile version */}
      <div className="md:hidden flex flex-col gap-4">
        {history.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-4 border border-gray-300"
          >
            <div className="flex justify-between mb-2">
              <span className="font-semibold">No:</span>
              <span>{index + 1}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Luas:</span>
              <span>{item.luas} m²</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">AC:</span>
              <span>{item.ac ? "Ya" : "Tidak"}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">KM Dalam:</span>
              <span>{item.kmDalam ? "Ya" : "Tidak"}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">WiFi:</span>
              <span>{item.wifi ? "Ya" : "Tidak"}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Parkir:</span>
              <span>{item.parkir ? "Ya" : "Tidak"}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Security:</span>
              <span>{item.security ? "Ya" : "Tidak"}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Jarak:</span>
              <span>{item.jarak} km</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Listrik:</span>
              <span>{item.listrik} W</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Lantai:</span>
              <span>{item.lantai}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Model:</span>
              <span>{item.model}</span>
            </div>
            <div className="flex justify-between font-semibold text-green-600">
              <span>Harga Prediksi:</span>
              <span>
                Rp {typeof item.result === "number" ? item.result.toLocaleString("id-ID") : "-"}
              </span>
            </div>
          </div>
        ))}

        {/* RMSE display */}
        {rmse !== undefined && (
          <div className="mt-2 text-right font-semibold">
            RMSE: {rmse.toFixed(2)}
          </div>
        )}
      </div>

      {/* Hapus Riwayat */}
      <div className="flex justify-end mt-4">
        <button
          onClick={clearHistory}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Hapus Riwayat
        </button>
      </div>
    </div>
  );
};

export default HistoryTable;
