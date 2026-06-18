"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { navigation } from "@/data/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-border dark:border-dark-border">
      <nav className="container-custom flex items-center justify-between h-16 lg:h-18">
        <Link
          href="/"
          className="flex items-center gap-2 group"
          onClick={() => setIsOpen(false)}
        >
          <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white">
            T
          </span>
          <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-accent">
            A
          </span>
          <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-secondary">
            W
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-secondary dark:text-accent bg-secondary/10 dark:bg-accent/10"
                    : "text-text dark:text-dark-text hover:text-secondary dark:hover:text-accent hover:bg-surface dark:hover:bg-dark-surface"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-primary dark:bg-accent dark:text-primary rounded-lg hover:bg-primary/90 dark:hover:bg-accent-hover transition-all duration-200"
          >
            <FiDownload className="w-4 h-4" />
            Download CV
          </a>
          <ThemeToggle />
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface dark:hover:bg-dark-surface transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <FiX className="w-6 h-6 text-text dark:text-dark-text" />
            ) : (
              <FiMenu className="w-6 h-6 text-text dark:text-dark-text" />
            )}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-dark-bg border-t border-border dark:border-dark-border">
          <div className="container-custom py-4 flex flex-col gap-1">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-secondary dark:text-accent bg-secondary/10 dark:bg-accent/10"
                      : "text-text dark:text-dark-text hover:text-secondary dark:hover:text-accent hover:bg-surface dark:hover:bg-dark-surface"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mt-2 px-4 py-3 text-base font-semibold text-white bg-primary dark:bg-accent dark:text-primary rounded-lg hover:bg-primary/90 dark:hover:bg-accent-hover transition-all duration-200"
            >
              <FiDownload className="w-4 h-4" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
