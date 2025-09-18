import { createContext, useContext, useState, useEffect } from "react";

const HistoryContext = createContext();

export const useHistoryContext = () => useContext(HistoryContext);

export const HistoryProvider = ({ children }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ tambahkan loading

  // Ambil data dari localStorage saat pertama kali load
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("history")) || [];
      console.log("History di-load dari localStorage:", saved);
      setHistory(saved);
    } catch (error) {
      console.error("Gagal parse history dari localStorage:", error);
      setHistory([]);
    } finally {
      setLoading(false); // ✅ selesai load
    }
  }, []);

  // Sync ke localStorage setiap ada perubahan
  useEffect(() => {
    if (!loading) { // jangan sync waktu masih loading awal
      console.log("History di-sync ke localStorage:", history);
      localStorage.setItem("history", JSON.stringify(history));
    }
  }, [history, loading]);

  const addToHistory = (data) => {
    setHistory((prev) => {
      const updated = [...prev, data];
      console.log("Data baru ditambahkan:", data);
      console.log("History setelah update:", updated);
      return updated;
    });
  };

  const clearHistory = () => {
    console.log("Riwayat dihapus");
    setHistory([]);
    localStorage.removeItem("history");
  };

  return (
    <HistoryContext.Provider
      value={{ history, addToHistory, clearHistory, loading }} // ✅ export loading
    >
      {children}
    </HistoryContext.Provider>
  );
};
