import React from "react";

export default function ImageGrid({ images, selected, setSelected }) {
  const toggle = (id) => {
    if (selected.includes(id)) setSelected(selected.filter((s) => s !== id));
    else setSelected([...selected, id]);
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((img) => (
        <div key={img.id} className="relative group overflow-hidden rounded-xl shadow hover:shadow-lg transition">
          <img
            src={img.urls.small}
            alt={img.alt_description || ""}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform"
          />
          <div className="absolute top-2 left-2 bg-white/90 rounded-lg p-1">
            <input
              type="checkbox"
              checked={selected.includes(img.id)}
              onChange={() => toggle(img.id)}
              className="w-4 h-4 accent-blue-600"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
