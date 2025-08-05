import * as React from "react";
import { SignInForm } from "@/auth/SignInForm";
import { useState } from "react";
import { PasswordReset } from "@/auth/PasswordReset";

interface Props {}

export const UnauthenticatedContent: React.FC<Props> = ({}) => {
  const [showReset, setShowReset] = useState(false);
  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto card ">
        <div className="text-center mb-8 flex flex-col items-center justify-center">
          <div className="mb-4">
            <h1 className="text-4xl font-bold text-[var(--color-accent)] mb-2">QOT</h1>
            <span className="text-xl text-[var(--color-text)] font-medium">Interiors</span>
          </div>
          {showReset ? (
            <p className="text-xl text-[var(--color-text-secondary)]">Reset password</p>
          ) : (
            <p className="text-xl text-[var(--color-text-secondary)]">Sign in to get started</p>
          )}
        </div>
        {showReset ? (
          <PasswordReset onBackToSignIn={() => setShowReset(false)} />
        ) : (
          <SignInForm onForgotPassword={() => setShowReset(true)} />
        )}
      </div>
    </div>
  );
};
