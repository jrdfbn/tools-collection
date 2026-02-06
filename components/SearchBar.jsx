"use client";

import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="relative flex-1">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-gray-400" />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tools by name or description..."
        className="w-full pl-12 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-12 flex items-center text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
        <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">
          {resultCount}
        </span>
      </div>
    </div>
  );
}
