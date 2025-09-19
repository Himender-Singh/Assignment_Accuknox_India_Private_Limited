import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { removeWidget } from "../features/dashboaxrdSlice";
import { IoIosClose } from "react-icons/io";

export default function WidgetList({ categories, onAddClick }) {
  const dispatch = useDispatch();

  return (
    <div className="space-y-4">
      {categories.map((cat, i) => (
        <div key={i} className="p-4 rounded">
          <h3 className="text-lg font-semibold mb-3">{cat.category}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* Existing widgets */}
            {cat.widgets.map((w) => (
              <div
                key={w.id}
                className="rounded-3xl shadow-xl p-3 relative bg-white"
              >
                <button
                  onClick={() =>
                    dispatch(removeWidget({ category: cat.category, id: w.id }))
                  }
                  className="absolute cursor-pointer top-2 right-2 text-gray-600"
                  title="Remove widget"
                >
                    <IoIosClose size={40} />
                </button>
                <h4 className="font-bold">{w.name}</h4>
                { (
                  <img
                    src={w.image || "https://community.softr.io/uploads/db9110/d19aead81112757d013f1d187fea05fe93d49dd8"}
                    alt={w.name}
                    className="mt-2 w-full h-48 object-fill rounded"
                  />
                )}
                {/* <p className="text-sm mt-2">{w.text}</p> */}
              </div>
            ))}

            {/* Always show Add Widget card */}
            <div
              onClick={() => onAddClick(cat.category)}
              className="p-4 w-full h-72 bg-white shadow-xl flex justify-center items-center rounded-2xl cursor-pointer"
            >
              <p className="text-gray-400 text-sm font-semibold p-2 border hover:text-black hover:border-black hover:bg-white border-gray-300 rounded-xl">+ Add Widget</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
