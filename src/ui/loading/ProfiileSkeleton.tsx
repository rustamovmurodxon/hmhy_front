import React from "react";
import { Skeleton } from "../Skeleton";

const FieldSkel = () => (
  <div className="space-y-2">
    <div className="flex items-center gap-2">
      <Skeleton className="h-5 w-5 rounded-md" />
      <Skeleton className="h-4 w-24" />
    </div>
    <Skeleton className="h-12 w-full rounded-xl" />
  </div>
);

const ProfileSkeleton: React.FC = () => {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-10">
        <Skeleton className="h-10 w-56" />

        <div className="flex gap-3">
          <Skeleton className="h-10 w-36 rounded-xl" />
          <Skeleton className="h-10 w-44 rounded-xl" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center gap-3 mb-8">
          <Skeleton className="h-6 w-6 rounded-lg" />
          <Skeleton className="h-6 w-48" />
        </div>

        <div className="space-y-8">
          <FieldSkel />
          <FieldSkel />

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-5 rounded-md" />
              <Skeleton className="h-4 w-14" />
            </div>
            <Skeleton className="h-10 w-40 rounded-full" />
          </div>

          <FieldSkel />
          <FieldSkel />
        </div>
      </div>
    </div>
  );
};

export default ProfileSkeleton;
