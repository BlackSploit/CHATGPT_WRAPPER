import * as React from "react";
import { SignOutButton } from "@/auth/SignOutButton";
import { routes, useRoute } from "@/routes";
import { Button } from "@/common/Button";

interface Props {}

export const AppHeader: React.FC<Props> = ({}) => {
  const route = useRoute();

  return (
    <header className="sticky top-0 z-20 bg-[var(--color-card)]/90 backdrop-blur-md p-4 flex justify-between items-center border-b border-[var(--color-border)] shadow-sm">
      <div className="flex items-center">
        {route.name === "image" ? (
          <Button
            variant="secondary"
            className="rounded-full shadow text-[var(--color-text)] hover:bg-[var(--color-border)] flex items-center"
            onClick={() => routes.dashboard().push()}
            aria-label="Back"
          >
            <span className="text-xl mr-1">←</span> Back
          </Button>
        ) : (
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-[var(--color-accent)] mr-2">QOT</h1>
            <span className="text-[var(--color-text)] font-medium">Interiors</span>
          </div>
        )}
      </div>
      <SignOutButton />
    </header>
  );
};
