import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { blogs, type BlogData } from "../data/blogs";

const Minddump: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeArticle, setActiveArticle] = useState<BlogData | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const topics = useMemo(() => {
    const list = Array.from(new Set(blogs.map((b) => b.topic)));
    return ["All", ...list];
  }, []);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesTopic = selectedTopic === "All" || blog.topic === selectedTopic;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        blog.title.toLowerCase().includes(q) ||
        blog.summary.toLowerCase().includes(q) ||
        blog.topic.toLowerCase().includes(q) ||
        (blog.tags && blog.tags.some((t) => t.toLowerCase().includes(q)));
      return matchesTopic && matchesSearch;
    });
  }, [selectedTopic, searchQuery]);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText("https://satyansh.indevs.in/minddump");
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div className="h-full w-full pt-16 overflow-y-auto terminal-scroll text-[#e2e8f0]">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12 animate-fade-in pb-32">
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#FFDE59] hover:text-white transition-colors uppercase tracking-widest font-semibold"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Return to OS // Workspace</span>
          </Link>

          {/* Canonical Domain Badge with Copy Button */}
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center gap-2 text-xs font-mono text-white/70 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#28c840] shadow-[0_0_8px_#28c840]" />
              <span className="text-[#FFDE59] font-semibold">satyansh.indevs.in/minddump</span>
            </div>
            <button
              onClick={handleCopyUrl}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 hover:text-white transition-all flex items-center gap-1.5"
              title="Copy Minddump URL"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">
                {copiedUrl ? "check" : "content_copy"}
              </span>
              <span>{copiedUrl ? "Copied!" : "Copy"}</span>
            </button>
          </div>
        </div>

        {/* Hero Title Area */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#FFDE59] shadow-[0_0_12px_rgba(255,222,89,0.9)]" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#FFDE59] font-bold">
              Journal // Technical Notebook & Brain Dumps
            </span>
          </div>

          <h1
            className="font-sans font-extrabold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-white"
            style={{
              textShadow: "0 4px 20px rgba(0,0,0,0.95), 0 8px 40px rgba(0,0,0,0.9)",
            }}
          >
            MINDDUMP.
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl text-[#94a3b8] font-light max-w-3xl leading-relaxed"
            style={{
              textShadow: "0 2px 10px rgba(0,0,0,0.9)",
            }}
          >
            Unfiltered systems architecture post-mortems, custom CUDA kernel optimization logs,
            parameter-efficient fine-tuning failure analyses, and thoughts from inside an Arch TTY.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Topic Filter Chips */}
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => {
                const isSelected = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-3.5 py-1.5 rounded-xl font-mono text-xs tracking-wider transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#FFDE59] text-black font-bold shadow-[0_0_15px_rgba(255,222,89,0.3)]"
                        : "bg-white/[0.03] text-white/70 hover:text-white hover:bg-white/[0.08] border border-white/[0.08]"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-[18px]">
                search
              </span>
              <input
                type="text"
                placeholder="Search dispatches..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.1] text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-[#FFDE59]/60 focus:bg-white/[0.05] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-white/40 pt-1">
            <span>
              Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? "entry" : "entries"}
            </span>
            <span>Ref: satyansh.indevs.in/minddump</span>
          </div>
        </div>

        {/* Blogs Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredBlogs.map((blog) => (
            <article
              key={blog.id}
              onClick={() => setActiveArticle(blog)}
              className="group relative p-7 sm:p-8 rounded-3xl bg-[#06080d]/85 border border-white/[0.08] hover:border-[#FFDE59]/40 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.98),_0_0_50px_rgba(0,0,0,0.85)] flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Ambient Hover Glow */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#FFDE59]/[0.03] group-hover:bg-[#FFDE59]/[0.08] blur-3xl rounded-full transition-all pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#FFDE59]/10 border border-[#FFDE59]/25 text-[#FFDE59] text-[10px] font-mono font-bold uppercase tracking-wider">
                    {blog.topic}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-white/40">
                    <span>{blog.date}</span>
                    {blog.readTime && (
                      <>
                        <span>•</span>
                        <span>{blog.readTime}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="font-sans font-bold text-xl sm:text-2xl text-white group-hover:text-[#FFDE59] transition-colors leading-snug"
                  style={{
                    textShadow: "0 2px 8px rgba(0,0,0,0.95)",
                  }}
                >
                  {blog.title}
                </h2>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-[#94a3b8] font-light leading-relaxed line-clamp-3">
                  {blog.summary}
                </p>

                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-white/60"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom CTA */}
              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono relative z-10">
                <span className="text-[#FFDE59] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
                  <span>Read Dispatch</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
                <span className="text-white/30 group-hover:text-white/60 transition-colors text-[11px]">
                  Ref: {blog.id}
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="py-20 text-center font-mono space-y-4 border border-dashed border-white/10 rounded-3xl bg-white/[0.01]">
            <p className="text-sm text-white/40 uppercase tracking-widest">
              [ NO_DISPATCHES_MATCHING_FILTER ]
            </p>
            <button
              onClick={() => {
                setSelectedTopic("All");
                setSearchQuery("");
              }}
              className="text-xs text-[#FFDE59] hover:underline uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Reader Modal / Slide-Over */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in font-sans"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[88vh] rounded-3xl bg-[#06080d]/95 border border-white/10 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.98),_0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-[#e2e8f0]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Title Bar */}
            <div className="h-14 bg-white/[0.03] border-b border-white/[0.08] px-6 flex items-center justify-between select-none shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] hover:brightness-110 flex items-center justify-center transition-all group"
                    title="Close"
                  >
                    <span className="opacity-0 group-hover:opacity-100 text-[9px] text-black font-bold">✕</span>
                  </button>
                  <div className="w-3.5 h-3.5 rounded-full bg-[#febc2e]" />
                  <div className="w-3.5 h-3.5 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-xs text-white/40 tracking-wider uppercase ml-4 truncate max-w-xs sm:max-w-md">
                  Minddump // {activeArticle.id}.md
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to={`/blog/${activeArticle.id}`}
                  className="px-3 py-1.5 bg-white/5 hover:bg-[#FFDE59] hover:text-black transition-all rounded-lg text-xs font-mono font-bold flex items-center gap-1 border border-white/10 text-white/80"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[15px]">open_in_new</span>
                  <span>Direct URL</span>
                </Link>
              </div>
            </div>

            {/* Modal Article Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 terminal-scroll bg-black/20 font-mono">
              {/* Header Info */}
              <div className="border-b border-white/[0.08] pb-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/50">
                  <span className="px-2.5 py-0.5 rounded bg-[#FFDE59]/10 text-[#FFDE59] border border-[#FFDE59]/25 font-bold uppercase">
                    {activeArticle.topic}
                  </span>
                  <span>•</span>
                  <span>{activeArticle.date}</span>
                  {activeArticle.readTime && (
                    <>
                      <span>•</span>
                      <span>{activeArticle.readTime}</span>
                    </>
                  )}
                </div>

                <h1
                  className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight"
                  style={{ textShadow: "0 2px 10px rgba(0,0,0,0.95)" }}
                >
                  {activeArticle.title}
                </h1>
                <p className="text-xs sm:text-sm text-white/60 font-sans font-light">
                  {activeArticle.summary}
                </p>
              </div>

              {/* Formatted Content Body */}
              <div className="space-y-6 text-sm sm:text-base text-[#cbd5e1] font-sans font-light leading-relaxed">
                {activeArticle.content.split("\n\n").map((paragraph, idx) => {
                  const trimmed = paragraph.trim();
                  if (!trimmed) return null;

                  if (trimmed.startsWith("## ")) {
                    return (
                      <h2
                        key={idx}
                        className="font-sans font-bold text-xl sm:text-2xl text-white uppercase tracking-wider pt-6 pb-2 border-b border-white/[0.06]"
                      >
                        {trimmed.replace("## ", "")}
                      </h2>
                    );
                  }

                  if (trimmed.startsWith("```")) {
                    const lines = trimmed.split("\n");
                    const codeSnippet = lines.slice(1, -1).join("\n");
                    return (
                      <pre
                        key={idx}
                        className="p-4 sm:p-5 rounded-2xl bg-[#090b10] border border-white/10 font-mono text-xs sm:text-sm text-[#a5f3fc] overflow-x-auto my-4 shadow-inner"
                      >
                        <code>{codeSnippet}</code>
                      </pre>
                    );
                  }

                  if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
                    const items = trimmed.split("\n");
                    return (
                      <ul key={idx} className="space-y-2 list-disc list-inside pl-2 text-white/80">
                        {items.map((item, i) => (
                          <li key={i}>{item.replace(/^[-*]\s+/, "")}</li>
                        ))}
                      </ul>
                    );
                  }

                  if (/^\d+\.\s+/.test(trimmed)) {
                    const items = trimmed.split("\n");
                    return (
                      <ol key={idx} className="space-y-2 list-decimal list-inside pl-2 text-white/80">
                        {items.map((item, i) => (
                          <li key={i}>{item.replace(/^\d+\.\s+/, "")}</li>
                        ))}
                      </ol>
                    );
                  }

                  return (
                    <p key={idx} className="leading-relaxed text-[#cbd5e1]">
                      {trimmed}
                    </p>
                  );
                })}
              </div>

              {/* Tags & Action Footer */}
              <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {activeArticle.tags?.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-white/60"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2 rounded-xl bg-white/10 hover:bg-[#FFDE59] hover:text-black transition-all text-xs font-mono font-bold"
                >
                  Close Dispatch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Minddump;
