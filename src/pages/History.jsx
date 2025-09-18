import HistoryTable from "../components/HistoryTable";
import { useHistoryContext } from "../context/HistoryContext";

const History = () => {
  const { history, clearHistory, loading } = useHistoryContext(); // 👈 ambil loading juga

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">Riwayat Prediksi</h2>
      <HistoryTable 
        history={history} 
        clearHistory={clearHistory} 
        loading={loading} // 👈 kirim ke komponen
      />
    </div>
  );
};

export default History;
