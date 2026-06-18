"use client";

interface FilterButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export default function FilterButton({
  label,
  active,
  onClick,
}: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
        active
          ? "bg-secondary text-white dark:bg-accent dark:text-primary shadow-sm"
          : "bg-surface dark:bg-dark-surface text-text-muted dark:text-dark-text-muted hover:bg-secondary/10 dark:hover:bg-accent/10 hover:text-secondary dark:hover:text-accent border border-border dark:border-dark-border"
      }`}
    >
      {label}
    </button>
  );
}
