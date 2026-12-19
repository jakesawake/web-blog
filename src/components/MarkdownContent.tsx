import ReactMarkdown from "react-markdown";
import remarkToc from "remark-toc";
import rehypeSlug from "rehype-slug";

type MarkdownContentProps = {
  content: string;
};

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-headings:scroll-mt-24">
      <ReactMarkdown
        skipHtml
        remarkPlugins={[[remarkToc, { maxDepth: 3, tight: true }]]}
        rehypePlugins={[rehypeSlug]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
