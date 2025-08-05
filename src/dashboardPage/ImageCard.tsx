import { Card } from "../common/Card";
import { routes } from "../routes";
import React from "react";

interface ImageCardProps {
  image: any; // Replace with proper Image type if available
}

export function ImageCard({ image }: ImageCardProps) {
  let statusLabel = "";
  let statusColor = "";
  if (image.status.kind === "uploading") {
    statusLabel = "Uploading";
    statusColor = "bg-[var(--color-border)] text-[var(--color-text-secondary)] border-[var(--color-border)]";
  } else if (image.status.kind === "uploaded") {
    statusLabel = "Uploaded";
    statusColor = "bg-[var(--color-accent)]/20 text-[var(--color-accent)] border-[var(--color-accent)]/30";
  } else if (image.status.kind === "generating") {
    statusLabel = "Generating";
    statusColor = "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
  } else if (image.status.kind === "generated") {
    statusLabel = "Complete";
    statusColor = "bg-green-500/20 text-green-400 border-green-500/30";
  }

  // Prompt is only present for generating/generated
  const prompt =
    image.status.kind === "generating" || image.status.kind === "generated"
      ? image.status.prompt
      : undefined;

  return (
    <Card
      className="cursor-pointer hover:shadow-xl transition-shadow flex flex-col gap-2 group border border-[var(--color-border)] relative"
      onClick={() => routes.image({ imageId: image._id.toString() }).push()}
      tabIndex={0}
      role="button"
      onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter" || e.key === " ")
          routes.image({ imageId: image._id.toString() }).push();
      }}
    >
      {/* Status pill */}
      <div
        className={`absolute top-3 right-3 px-3 py-1 z-10 rounded-full text-xs font-semibold border shadow-sm ${statusColor}`}
      >
        {statusLabel}
      </div>
      {/* Image(s) */}
      {image.status.kind === "uploading" && (
        <div className="animate-pulse bg-[var(--color-border)] h-48 rounded-lg flex items-center justify-center w-full">
          <span className="text-lg text-[var(--color-text-secondary)]">Uploading...</span>
        </div>
      )}
      {image.status.kind === "uploaded" && (
        <img
          src={image.status.image.url}
          alt="Original"
          className="w-full h-48 object-cover rounded-lg"
        />
      )}
      {image.status.kind === "generating" && (
        <div className="relative w-full h-48 flex items-center justify-center">
          <img
            src={image.status.image.url}
            alt="Original"
            className="w-full h-48 object-cover rounded-lg opacity-60"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 rounded-lg z-10">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-t-[var(--color-accent)] border-[var(--color-border)] mb-2 bg-[var(--color-card)]/70"></div>
            <span className="text-sm text-white font-semibold">
              Generating...
            </span>
          </div>
        </div>
      )}
      {image.status.kind === "generated" && (
        <div className="grid grid-cols-2 gap-2">
          <img
            src={image.status.image.url}
            alt="Original"
            className="w-full h-24 object-cover rounded-lg"
          />
          <img
            src={image.status.decoratedImage.url}
            alt="Decorated"
            className="w-full h-24 object-cover rounded-lg"
          />
        </div>
      )}
      {/* Prompt text */}
      {prompt && (
        <div
          className="text-xs text-[var(--color-text-secondary)] italic mt-2 truncate"
          title={prompt}
        >
          {prompt}
        </div>
      )}
    </Card>
  );
}
