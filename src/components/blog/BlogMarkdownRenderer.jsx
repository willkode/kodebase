import React from 'react';
import ReactMarkdown from 'react-markdown';
import BlogCopyButton from './BlogCopyButton';

const components = {
  h1: ({ children }) => (
    <div className="relative mb-10 mt-12">
      <div className="absolute -inset-4 bg-gradient-to-r from-red-600/10 to-orange-600/10 rounded-2xl blur-xl" />
      <h1 className="relative text-2xl md:text-3xl font-bold text-white bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
        {children}
      </h1>
    </div>
  ),
  h2: ({ children }) => (
    <div className="mt-12 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-8 w-1 bg-gradient-to-b from-red-500 to-orange-500 rounded-full" />
        <h2 className="text-xl md:text-2xl font-bold text-white">
          {children}
        </h2>
      </div>
    </div>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg md:text-xl font-semibold text-white mt-8 mb-3">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base md:text-lg font-semibold text-gray-200 mt-6 mb-2">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-gray-300 leading-relaxed mb-5 text-[15px]">
      {children}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="text-white font-semibold bg-white/5 px-1 rounded">
      {children}
    </strong>
  ),
  em: ({ children }) => <em className="text-gray-200 italic">{children}</em>,
  a: ({ href, children }) => (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="text-red-400 hover:text-red-300 underline decoration-red-500/30 underline-offset-2 hover:decoration-red-400 transition-all font-medium"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="space-y-3 mb-6 bg-[#111827] border border-gray-800 rounded-xl p-6">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="space-y-3 mb-6 bg-[#111827] border border-gray-800 rounded-xl p-6 list-decimal list-inside">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-gray-300 leading-relaxed flex items-start gap-3">
      <span className="text-red-500 text-lg leading-none mt-0.5">•</span>
      <span className="flex-1">{children}</span>
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="relative border-l-4 border-red-500 bg-gradient-to-r from-red-500/10 via-red-500/5 to-transparent rounded-r-xl px-6 py-5 my-8 text-gray-300 italic">
      <div className="absolute top-3 left-3 text-red-500/20 text-5xl font-serif leading-none">"</div>
      <div className="relative z-10">{children}</div>
    </blockquote>
  ),
  hr: () => (
    <div className="my-10 flex items-center justify-center">
      <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent w-full" />
    </div>
  ),
  code: ({ inline, children }) => {
    if (inline) {
      return (
        <code className="bg-[#1a2332] text-red-300 px-2 py-0.5 rounded text-sm font-mono border border-gray-800">
          {children}
        </code>
      );
    }
    const text = String(children).replace(/\n$/, '');
    return (
      <div className="my-8 rounded-xl overflow-hidden border border-gray-800 bg-[#0d1117] shadow-xl">
        <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-[#161b22] to-[#1a1f26] border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            <span className="text-xs text-gray-400 font-mono">Prompt</span>
          </div>
          <BlogCopyButton text={text} />
        </div>
        <pre className="p-5 overflow-x-auto bg-[#0d1117]">
          <code className="text-sm text-gray-300 font-mono leading-relaxed">
            {children}
          </code>
        </pre>
      </div>
    );
  },
  pre: ({ children }) => <>{children}</>,
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-gray-800 bg-[#111827] shadow-lg">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-gradient-to-r from-[#1a2332] to-[#1e2736] border-b border-gray-800">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="text-left text-white font-semibold px-5 py-3.5">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="text-gray-300 px-5 py-3.5 border-t border-gray-800/50">
      {children}
    </td>
  ),
  input: ({ type, checked }) => {
    if (type === 'checkbox') {
      return (
        <span className={`inline-flex items-center justify-center w-5 h-5 rounded border-2 ${
          checked 
            ? 'bg-gradient-to-br from-red-600 to-orange-600 border-red-600 text-white' 
            : 'border-gray-600 bg-gray-800'
        } mr-3 shrink-0`}>
          {checked && <span className="text-xs font-bold">✓</span>}
        </span>
      );
    }
    return null;
  },
};

export default function BlogMarkdownRenderer({ content }) {
  if (!content) return null;

  if (content.trim().startsWith('<')) {
    return (
      <div
        className="blog-html-content"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return <ReactMarkdown components={components}>{content}</ReactMarkdown>;
}