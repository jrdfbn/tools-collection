"use client";

import { ExternalLink, Trash2, Star } from "lucide-react";
import { useState } from "react";

export default function ToolCard({ tool, category, onDelete, delay = 0 }) {
  const [isHovered, setIsHovered] = useState(false);

  // Extract domain from URL for display
  const getDomain = (url) => {
    try {
      const domain = new URL(url).hostname.replace("www.", "");
      return domain;
    } catch {
      return url;
    }
  };

  // Handle multiple URLs (comma separated in name)
  const hasMultipleLinks = tool.name.includes("], [");

  // Parse links from the name if it contains multiple
  const parseLinks = (name, url) => {
    if (!hasMultipleLinks) {
      return [{ name: name.replace(/[\[\]]/g, ""), url }];
    }

    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const links = [];
    let match;

    // If the description contains the links pattern
    const fullText = `[${name}](${url})`;
    while ((match = linkRegex.exec(tool.description)) !== null) {
      links.push({ name: match[1], url: match[2] });
    }

    if (links.length === 0) {
      return [{ name: name.replace(/[\[\]]/g, ""), url }];
    }

    return links;
  };

  const links = parseLinks(tool.name, tool.url);

  return (
    <div
      className="group glass rounded-xl p-5 card-hover relative overflow-hidden animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            {links.length === 1 ? (
              <a
                href={links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg font-semibold text-white hover:text-purple-400 transition-colors group/link"
              >
                <span>{links[0].name}</span>
                <ExternalLink className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
              </a>
            ) : (
              <div className="flex flex-wrap gap-2">
                {links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-1 bg-white/10 rounded-lg text-sm font-medium text-white hover:text-purple-400 hover:bg-white/20 transition-all"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {tool.isCustom && (
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded-full">
                Custom
              </span>
              <button
                onClick={() => onDelete(category, tool.name)}
                className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          {tool.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <span className="text-xs text-gray-500 truncate max-w-[200px]">
            {getDomain(tool.url || links[0]?.url)}
          </span>

          <a
            href={tool.url || links[0]?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 transition-colors"
          >
            Visit
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
