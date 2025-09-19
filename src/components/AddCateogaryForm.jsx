import React, { useState } from 'react';

export default function AddCategoryForm({ onAdd }) {
  const [categoryName, setCategoryName] = useState('');

  const handleSubmit = () => {
    if (!categoryName.trim()) return;
    onAdd(categoryName.trim());
    setCategoryName('');
  };

  return (
    <div className="flex flex-col w-full bg-white items-center gap-2">
      <input
        type="text"
        placeholder="Category Name"
        className="border p-2 rounded w-full"
        value={categoryName}
        onChange={(e) => setCategoryName(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-3 py-2 rounded"
      >
        + Add Category
      </button>
    </div>
  );
}
