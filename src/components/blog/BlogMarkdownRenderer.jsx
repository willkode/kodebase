import React from 'react';
import ReactMarkdown from 'react-markdown';
import BlogCopyButton from './BlogCopyButton';

const components = {
  h1: ({ children }) => (
    <h1 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl md:text-2xl font-bold text-white mt-10 mb-3 pb-2 border-b border-gray-800">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg md:text-xl font-semibold text-white mt-8 mb-2">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base md:text-lg font-semibold text-gray-200 mt-6 mb-2">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-gray-300 leading-relaxed mb-4">{children}</p>
  ),
  strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
  em: ({ children }) => <em className="text-gray-200 italic">{children}</em>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 underline">
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="space-y-2 mb-6">{children}</ul>,
  ol: ({ children }) => <ol className="space-y-2 mb-6 list-decimal list-inside">{children}</ol>,
  li: ({ children }) => (
    <li className="text-gray-300 leading-relaxed pl-1">
      {children}
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-red-500 pl-4 my-6 text-gray-400 italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-gray-800 my-8" />,
  code: ({ inline, children }) => {
    if (inline) {
      return (
        <code className="bg-gray-800 text-red-300 px-1.5 py-0.5 rounded text-sm font-mono">
          {children}
        </code>
      );
    }
    const text = String(children).replace(/\n$/, '');
    return (
      <div className="my-6 rounded-lg overflow-hidden border border-gray-800 bg-[#0d1117]">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
          <span className="text-xs text-gray-500">Code</span>
          <BlogCopyButton text={text} />
        </div>
        <pre className="p-4 overflow-x-auto">
          <code className="text-sm text-gray-300 font-mono">{children}</code>
        </pre>
      </div>
    );
  },
  pre: ({ children }) => <>{children}</>,
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-gray-800">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-gray-900 border-b border-gray-800">{children}</thead>,
  th: ({ children }) => <th className="text-left text-white font-semibold px-4 py-3">{children}</th>,
  td: ({ children }) => <td className="text-gray-300 px-4 py-3 border-t border-gray-800/50">{children}</td>,
  input: ({ type, checked }) => {
    if (type === 'checkbox') {
      return (
        <span className={`inline-flex items-center justify-center w-4 h-4 rounded border ${
          checked ? 'bg-red-600 border-red-600 text-white' : 'border-gray-600'
        } mr-2`}>
          {checked && <span className="text-xs">✓</span>}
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