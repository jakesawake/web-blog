import type { ReactNode } from "react";
import { FaGithub, FaCode, FaLinkedin } from "react-icons/fa";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-canvas text-text">
      <header className="fixed flex w-full items-center justify-between border-b border-divider bg-canvas p-2">
        <a aria-label="Home" className="text-red" href="/">
          <FaCode className="size-10" />
        </a>
        <div className="flex gap-4">
          <a
            className="text-red"
            aria-label="LinkedIn Profile"
            href="https://www.linkedin.com/in/jake-canlas-bb15431a2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="size-10" />
          </a>
          <a
            className="text-red"
            aria-label="Github Profile"
            href="https://github.com/jakesawake"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="size-10" />
          </a>
        </div>
      </header>
      <main className="mx-auto flex max-w-5xl flex-col px-4 pt-24 md:px-8">
        {children}
      </main>
    </div>
  );
}
