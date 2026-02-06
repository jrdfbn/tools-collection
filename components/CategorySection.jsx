"use client";

import ToolCard from "./ToolCard";

export default function CategorySection({
  category,
  tools,
  icon,
  onDelete,
  delay = 0,
}) {
  return (
    <section
      className="animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">{icon}</span>
        <h2 className="text-2xl font-bold text-white">{category}</h2>
        <span className="px-3 py-1 text-sm bg-white/10 rounded-full text-gray-400">
          {tools.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool, index) => (
          <ToolCard
            key={`${tool.name}-${index}`}
            tool={tool}
            category={category}
            onDelete={onDelete}
            delay={index * 50}
          />
        ))}
      </div>
    </section>
  );
}
