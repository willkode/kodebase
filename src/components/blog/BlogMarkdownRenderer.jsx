import React from 'react';
import ReactMarkdown from 'react-markdown';
import BlogCopyButton from './BlogCopyButton';

const components = {
  h1: ({ children }) => (
    <h1 className="text-3xl md:text-4xl font-black text-white mt-14 mb-5 tracking-tight">{children}</h1>
  ),
  h2: ({ children }) => (
    <div className="mt-12 mb-5">
      <h2 className="text-2xl font-bold text-white flex items-center gap-3">
        <span className="w-1 h-7 bg-red-500 rounded-full shrink-0" />
        {children}
      </h2>
    </div>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-semibold text-white mt-8 mb-3">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-lg font-semibold text-gray-200 mt-6 mb-2">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-gray-300/90 leading-[1.8] mb-5 text-[16px]">{children}</p>
  ),
  strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
  em: ({ children }) => <em className="text-gray-200 italic">{children}</em>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 underline decoration-red-500/30 underline-offset-2 hover:decoration-red-400 transition-colors">
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="space-y-3 mb-6 ml-1">{children}</ul>,
  ol: ({ children }) => <ol className="space-y-3 mb-6 ml-1 counter-reset-list">{children}</ol>,
  li: ({ children, ordered, index }) => (
    <li className="flex items-start gap-3 text-gray-300/90 text-[16px] leading-[1.7]">
      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-[11px] shrink-0" />
      <span className="flex-1">{children}</span>
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-red-500 bg-gradient-to-r from-red-500/5 to-transparent rounded-r-xl px-6 py-5 my-8 text-gray-300 italic">
      {children}
    </blockquote>
  ),
  hr: () => (
    <div className="my-10 flex items-center gap-3 justify-center">
      <span className="w-1.5 h-1.5 rounded-full bg-gray-700" />
      <span className="w-1.5 h-1.5 rounded-full bg-gray-700" />
      <span className="w-1.5 h-1.5 rounded-full bg-gray-700" />
    </div>
  ),
  code: ({ inline, children }) => {
    if (inline) {
      return (
        <code className="bg-[#1a2332] text-red-300 px-2 py-0.5 rounded text-[14px] font-mono border border-gray-800/80">
          {children}
        </code>
      );
    }
    const text = String(children).replace(/\n$/, '');
    return (
      <div className="my-6 rounded-xl overflow-hidden border border-gray-800/80 bg-[#0d1117] shadow-lg shadow-black/20">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-gray-800/80">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-gray-500 font-mono ml-2">prompt</span>
          </div>
          <BlogCopyButton text={text} />
        </div>
        <pre className="p-5 overflow-x-auto">
          <code className="text-[13px] text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">{children}</code>
        </pre>
      </div>
    );
  },
  pre: ({ children }) => <>{children}</>,
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-gray-800/80 shadow-lg shadow-black/10">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-[#1a2332] border-b border-gray-800">{children}</thead>,
  th: ({ children }) => <th className="text-left text-white font-semibold px-5 py-3.5 text-sm">{children}</th>,
  td: ({ children }) => <td className="text-gray-300 px-5 py-3.5 border-t border-gray-800/50">{children}</td>,
  input: ({ type, checked }) => {
    if (type === 'checkbox') {
      return (
        <span className={`inline-flex items-center justify-center w-5 h-5 rounded border-2 ${
          checked ? 'bg-red-600 border-red-600 text-white' : 'border-gray-600 bg-transparent'
        } mr-2 shrink-0`}>
          {checked && <span className="text-[10px] font-bold">✓</span>}
        </span>
      );
    }
    return null;
  },
};

export default function BlogMarkdownRenderer({ content }) {
  if (!content) return null;

  if (content.trim().startsWith('<')) {
    return <div dangerouslySetInnerHTML={{ __html: content }} />;
  }

  return <ReactMarkdown components={components}>{content}</ReactMarkdown>;
}