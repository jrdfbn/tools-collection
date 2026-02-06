"use client";

import { useState, useEffect, useMemo } from "react";
import { Search, Plus, Sparkles, Github, ExternalLink } from "lucide-react";
import { initialTools } from "@/data/tools";
import SearchBar from "@/components/SearchBar";
import CategorySection from "@/components/CategorySection";
import AddModal from "@/components/AddModal";

export default function Home() {
  const [tools, setTools] = useState(initialTools);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  // Load custom tools from localStorage
  useEffect(() => {
    const savedTools = localStorage.getItem("customTools");
    if (savedTools) {
      const customTools = JSON.parse(savedTools);
      setTools((prev) => {
        const merged = { ...prev };
        Object.keys(customTools).forEach((category) => {
          if (merged[category]) {
            merged[category] = [...merged[category], ...customTools[category]];
          } else {
            merged[category] = customTools[category];
          }
        });
        return merged;
      });
    }
  }, []);

  // Filter tools based on search query
  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) {
      if (activeCategory === "all") return tools;
      return { [activeCategory]: tools[activeCategory] || [] };
    }

    const query = searchQuery.toLowerCase();
    const filtered = {};

    Object.keys(tools).forEach((category) => {
      if (activeCategory !== "all" && category !== activeCategory) return;

      const matchingTools = tools[category].filter(
        (tool) =>
          tool.name.toLowerCase().includes(query) ||
          tool.description.toLowerCase().includes(query),
      );

      if (matchingTools.length > 0) {
        filtered[category] = matchingTools;
      }
    });

    return filtered;
  }, [tools, searchQuery, activeCategory]);

  // Add new tool
  const handleAddTool = (newTool) => {
    const { category, ...toolData } = newTool;

    setTools((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), { ...toolData, isCustom: true }],
    }));

    // Save to localStorage
    const savedTools = JSON.parse(localStorage.getItem("customTools") || "{}");
    savedTools[category] = [
      ...(savedTools[category] || []),
      { ...toolData, isCustom: true },
    ];
    localStorage.setItem("customTools", JSON.stringify(savedTools));

    setIsModalOpen(false);
  };

  // Delete custom tool
  const handleDeleteTool = (category, toolName) => {
    setTools((prev) => ({
      ...prev,
      [category]: prev[category].filter((t) => t.name !== toolName),
    }));

    const savedTools = JSON.parse(localStorage.getItem("customTools") || "{}");
    if (savedTools[category]) {
      savedTools[category] = savedTools[category].filter(
        (t) => t.name !== toolName,
      );
      localStorage.setItem("customTools", JSON.stringify(savedTools));
    }
  };

  const categories = Object.keys(tools);
  const totalTools = Object.values(tools).reduce(
    (acc, cat) => acc + cat.length,
    0,
  );
  const filteredCount = Object.values(filteredTools).reduce(
    (acc, cat) => acc + cat.length,
    0,
  );

  const categoryIcons = {
    "Online Tools": "🔗",
    "Desktop Apps": "💻",
    "Chrome Extensions": "🌐",
    "VSCode Extensions": "📝",
    Misc: "📦",
  };

  return (
    <main className="min-h-screen">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-300">
              {totalTools} tools & resources
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">🧰 Tools & Resources</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A curated collection of useful tools and resources for developers,
            designers, and everyone else.
          </p>
        </header>

        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 animate-slide-up">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            resultCount={filteredCount}
          />

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-medium hover:from-purple-500 hover:to-blue-500 transition-all duration-300 glow-hover whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Add Tool
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 animate-slide-up">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                : "glass text-gray-300 hover:text-white hover:bg-white/10"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                  : "glass text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <span>{categoryIcons[category] || "📁"}</span>
              <span className="hidden sm:inline">{category}</span>
              <span className="text-xs opacity-70">
                ({tools[category]?.length || 0})
              </span>
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="space-y-12">
          {Object.keys(filteredTools).length > 0 ? (
            Object.entries(filteredTools).map(
              ([category, categoryTools], index) => (
                <CategorySection
                  key={category}
                  category={category}
                  tools={categoryTools}
                  icon={categoryIcons[category]}
                  onDelete={handleDeleteTool}
                  delay={index * 100}
                />
              ),
            )
          ) : (
            <div className="text-center py-20 glass rounded-2xl">
              <Search className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-medium text-gray-400 mb-2">
                No tools found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search or add a new tool
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-white/10 text-center text-gray-500">
          <p>Built with ❤️ using Next.js & Tailwind CSS</p>
        </footer>
      </div>

      {/* Add Modal */}
      <AddModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTool}
        categories={categories}
      />
    </main>
  );
}
