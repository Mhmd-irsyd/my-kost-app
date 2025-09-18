import React from "react";

const ModelSelector = ({ selectedModel, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-2">Pilih Model Prediksi:</label>
      <div className="flex flex-col md:flex-row gap-4">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="model"
            value="linear"
            checked={selectedModel === "linear"}
            onChange={(e) => onChange(e.target.value)}
          />
          Regresi Linier
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="model"
            value="tree"
            checked={selectedModel === "tree"}
            onChange={(e) => onChange(e.target.value)}
          />
          Decision Tree
        </label>
      </div>
    </div>
  );
};

export default ModelSelector;
