import React from "react";
import { Button } from "./Button";
import { cn } from "./utils";

interface TabsProps {
  tabs: string[];
  selectedIndex: number;
  onTabChange: (index: number) => void;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  selectedIndex,
  onTabChange,
  className = "",
}) => {
  return (
    <div
      className={cn(
        "flex bg-[var(--color-border)] rounded-lg p-1 w-fit mx-auto mb-2 border border-[var(--color-border)]",
        className
      )}
      role="tablist"
    >
      {tabs.map((tab, idx) => (
        <Button
          key={tab}
          variant="link"
          className={cn(
            "px-6 py-2 rounded-md transition font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]",
            selectedIndex === idx
              ? "bg-[var(--color-card)] shadow text-[var(--color-text)]"
              : "bg-[var(--color-border)] text-[var(--color-text-secondary)]"
          )}
          onClick={() => onTabChange(idx)}
          aria-selected={selectedIndex === idx}
          aria-controls={`tab-panel-${idx}`}
          role="tab"
          tabIndex={selectedIndex === idx ? 0 : -1}
        >
          {tab}
        </Button>
      ))}
    </div>
  );
};

export default Tabs;
