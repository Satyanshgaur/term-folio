import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogs } from '../data/blogs';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blog = blogs.find(b => b.id === id);

  if (!blog) {
    return (
      <div className="pt-32 px-margin-desktop text-center font-mono">
        <p className="text-syntax-purple mb-8 uppercase tracking-widest">[ 404_JOURNAL_NOT_FOUND ]</p>
        <Link to="/" className="text-syntax-blue hover:underline uppercase text-xs">Return to Workspace</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 px-margin-desktop max-w-4xl mx-auto pb-40 font-mono text-text-main/90">
      <div className="flex items-center gap-6 mb-16 uppercase text-[10px] tracking-[0.25em] font-bold">
        <Link to="/minddump" className="text-[#FFDE59] hover:underline flex items-center gap-1.5">
          <span aria-hidden="true" className="material-symbols-outlined text-[16px]">arrow_back</span>
          Return to Minddump
        </Link>
        <span className="text-white/20">|</span>
        <Link to="/" className="text-syntax-blue hover:underline flex items-center gap-1.5">
          <span aria-hidden="true" className="material-symbols-outlined text-[16px]">terminal</span>
          Workspace
        </Link>
      </div>
      
      <article className="space-y-12 animate-fade-in">
        <div className="space-y-6 border-l-2 border-[#FFDE59] pl-8">
          <div className="flex items-center gap-4 text-[10px] opacity-40 uppercase tracking-[0.4em] font-bold">
            <span>Minddump_Entry</span>
            <span className="h-px w-12 bg-border-glass"></span>
            <span>Ref: {blog.id}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-text-main uppercase tracking-tight leading-tight">{blog.title}</h1>
          <div className="flex flex-wrap gap-4 sm:gap-8 text-[11px] uppercase tracking-[0.2em] font-bold">
            <span className="text-[#FFDE59]">{blog.date}</span>
            {blog.readTime && (
              <>
                <span className="text-text-main/30">//</span>
                <span className="text-white/50">{blog.readTime}</span>
              </>
            )}
            <span className="text-text-main/30">//</span>
            <span className="text-syntax-blue">Topic: {blog.topic}</span>
          </div>
        </div>

        <div className="h-px bg-border-glass w-full"></div>

        <div className="space-y-6 text-base sm:text-lg leading-relaxed text-text-main/80 font-sans font-light">
          {blog.content.split('\n\n').map((paragraph, i) => {
            const trimmed = paragraph.trim();
            if (!trimmed) return null;

            if (trimmed.startsWith('##')) {
              return (
                <h2 
                  key={i} 
                  className="font-sans font-bold text-2xl text-text-main uppercase tracking-wide mt-12 mb-4 border-b border-white/10 pb-2"
                >
                  {trimmed.replace(/^##+\s*/, '')}
                </h2>
              );
            }

            if (trimmed.startsWith('```')) {
              const lines = trimmed.split('\n');
              const code = lines.slice(1, -1).join('\n');
              return (
                <pre 
                  key={i} 
                  className="p-5 rounded-2xl bg-[#090b10] border border-white/10 font-mono text-xs sm:text-sm text-[#a5f3fc] overflow-x-auto my-6 shadow-inner"
                >
                  <code>{code}</code>
                </pre>
              );
            }

            if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
              const items = trimmed.split('\n');
              return (
                <ul key={i} className="space-y-2 list-disc list-inside pl-2 text-text-main/80">
                  {items.map((item, idx) => (
                    <li key={idx}>{item.replace(/^[-*]\s+/, '')}</li>
                  ))}
                </ul>
              );
            }

            return <p key={i} className="leading-relaxed">{trimmed}</p>;
          })}
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
