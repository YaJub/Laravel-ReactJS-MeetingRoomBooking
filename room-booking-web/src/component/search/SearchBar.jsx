import React, { useState } from "react";

export default function SearchBar({ placeholder = "Search...", onSearch }) {
  const [keyword, setKeyword] = useState("");

  return (
    <div className="flex items-center gap-2 bg-gray-100 p-3 rounded-lg shadow">
      <input
        type="text"
        placeholder={placeholder}
        value={keyword}
        onChange={(e) => {
          const kw = e.target.value;
          setKeyword(kw);
          onSearch && onSearch(kw);
        }}
        className="px-3 py-2 border rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
