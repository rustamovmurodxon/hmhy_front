import React from "react";

type Props = {
  className?: string;
};

export const Skeleton: React.FC<Props> = ({ className = "" }) => {
  return (
    <div
      className={`relative overflow-hidden bg-gray-200/80 rounded-xl ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.2s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
    </div>
  );
};

export const SkeletonCircle: React.FC<Props> = ({ className = "" }) => {
  return <Skeleton className={`rounded-full ${className}`} />;
};
