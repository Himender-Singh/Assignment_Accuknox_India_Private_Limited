import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addWidget } from "../features/dashboaxrdSlice";
import { IoIosClose } from "react-icons/io";

export default function WidgetForm({ category, onClose }) {
  const categories = useSelector((state) => state.dashboard.categories);
  const dispatch = useDispatch();

  const [newWidget, setNewWidget] = useState({ name: "", text: "", image: "" });
  const [selectedCategory, setSelectedCategory] = useState(category || "");

  useEffect(() => {
    if (category) setSelectedCategory(category);
  }, [category]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewWidget({ ...newWidget, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddWidget = () => {
    if (!newWidget.name || !newWidget.text || !selectedCategory) return;
    dispatch(addWidget({ category: selectedCategory, ...newWidget }));
    setNewWidget({ name: "", text: "", image: "" });
    setSelectedCategory(category || "");
    onClose(); // close sidebar after adding
  };

  return (
    <div className="fixed bg-black opacity-90 inset-0 flex justify-end z-50">
      {/* Sidebar */}
      <div className="bg-white w-1/2 h-full p-6 shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-8 right-12 cursor-pointer text-white text-2xl font-bold hover:text-gray-200"
        >
          <IoIosClose size={40} />
        </button>

        <h2 className="text-lg bg-blue-800 text-white p-3 font-semibold mb-2">Add Widget</h2>
        <p className="mb-2">personalize your dashboard by adding the widget.</p>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Widget Name"
            className="border p-2 rounded"
            value={newWidget.name}
            onChange={(e) => setNewWidget({ ...newWidget, name: e.target.value })}
          />

          <input type="file" onChange={handleFileChange} />

          <input
            type="text"
            placeholder="Widget Text"
            className="border p-2 rounded"
            value={newWidget.text}
            onChange={(e) => setNewWidget({ ...newWidget, text: e.target.value })}
          />

          <select
            className="border p-2 rounded"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat.category}>
                {cat.category}
              </option>
            ))}
          </select>

          <button
            onClick={handleAddWidget}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Widget
          </button>
        </div>
      </div>
    </div>
  );
}
