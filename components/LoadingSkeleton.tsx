import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingSkeleton() {
  return (
    <div className="flex flex-col h-full gap-4 p-4 animate-pulse">
      {/* Request header */}
      <div className="flex gap-2 items-center">
        <Skeleton className="h-8 w-24 rounded-md" />
        <Skeleton className="h-8 w-32 rounded-md" />
        <Skeleton className="h-8 flex-1 rounded-md" />
        <Skeleton className="h-8 w-20 rounded-md" />
      </div>

      {/* Tabs */}
      <div className="flex gap-3 mt-2">
        <Skeleton className="h-6 w-16 rounded" />
        <Skeleton className="h-6 w-16 rounded" />
        <Skeleton className="h-6 w-16 rounded" />
        <Skeleton className="h-6 w-16 rounded" />
      </div>

      {/* Request body */}
      <div className="flex-1 flex flex-col gap-3 mt-2">
        <Skeleton className="h-10 w-full rounded-md" />
        <Skeleton className="h-10 w-full rounded-md" />
        <Skeleton className="h-32 w-full rounded-md" />
        <Skeleton className="h-32 w-full rounded-md" />
      </div>

      {/* Response area */}
      <div className="flex flex-col gap-3 mt-4">
        <Skeleton className="h-6 w-40 rounded" />
        <Skeleton className="h-24 w-full rounded-md" />
      </div>
    </div>
  );
}
