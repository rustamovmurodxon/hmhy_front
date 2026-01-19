import { Skeleton, SkeletonCircle } from "../Skeleton";

export default function LessonsSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <Skeleton className="h-8 w-60" />

      <Skeleton className="h-12 w-full rounded-xl" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-4">
              <SkeletonCircle className="w-14 h-14" />
              <div>
                <Skeleton className="h-4 w-32 mb-2" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>

            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-24" />

            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
