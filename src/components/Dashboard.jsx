import React, { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addCategory } from "../features/dashboaxrdSlice";
import AddCategoryForm from "./AddCateogaryForm";
import WidgetForm from "./WidgetForm";
import WidgetList from "./WidgetList";
import { IoIosClose } from "react-icons/io";

export default function Dashboard() {
  const categories = useSelector((state) => state.dashboard.categories);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [openCategory, setOpenCategory] = useState(null);
  const [showAddCategory, setShowAddCategory] = useState(false);

  // Flatten all widgets
  const allWidgets = useMemo(
    () =>
      categories.flatMap((cat) =>
        cat.widgets.map((w) => ({ ...w, category: cat.category }))
      ),
    [categories]
  );

  // Filter widgets
  const filteredWidgets = searchTerm
    ? allWidgets.filter((w) =>
        w.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="bg-blue-50 min-h-screen">
      <div className="p-6 max-w-8xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
          <h1 className="text-3xl font-bold">CNAPP Dashboard</h1>

          {/* Right Side Controls */}
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3 ml-auto">
            {/* Search */}
            <div className="p-2 rounded w-full sm:w-72">
              <input
                type="text"
                placeholder="Search widgets..."
                className="p-2 bg-white border border-gray-200 rounded w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Add Category Button */}
            <button
              onClick={() => setShowAddCategory(true)}
              className="bg-white text-gray-500 py-2 px-5 rounded hover:text-black shadow hover:border cursor-pointer transition"
            >
              Add Category +
            </button>
          </div>
        </div>

        {/* Modal for Add Category */}
        {showAddCategory && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
              {/* Close Button */}
              <button
                onClick={() => setShowAddCategory(false)}
                className="absolute cursor-pointer top-3 right-3 text-gray-500 hover:text-gray-700"
              >
                <IoIosClose size={40} />
              </button>

              <h2 className="text-xl font-semibold mb-4">Add Category</h2>
              <AddCategoryForm
                onAdd={(name) => {
                  if (name.trim()) {
                    dispatch(addCategory(name.trim()));
                    setShowAddCategory(false); // close modal after adding
                  }
                }}
              />
            </div>
          </div>
        )}

        {/* Add Widget Form */}
        {openCategory && (
          <WidgetForm
            category={openCategory}
            onClose={() => setOpenCategory(null)}
          />
        )}

        {/* Dashboard */}
        {searchTerm ? (
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-3">
              Search Results ({filteredWidgets.length})
            </h2>
            {filteredWidgets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredWidgets.map((w, i) => (
                  <div key={i} className="border p-4 rounded shadow bg-gray-50">
                    <img
                      src={
                        w.image ||
                        "https://community.softr.io/uploads/db9110/d19aead81112757d013f1d187fea05fe93d49dd8"
                      }
                      alt={w.name}
                      className="h-48 w-full object-cover rounded mb-2"
                    />
                    <h3 className="font-semibold">{w.name}</h3>
                    <p className="text-gray-600 text-sm">{w.text}</p>
                    <span className="text-xs text-gray-400">
                      Category: {w.category}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No widgets found.</p>
            )}
          </div>
        ) : (
          <WidgetList categories={categories} onAddClick={setOpenCategory} />
        )}
      </div>
    </div>
  );
}
