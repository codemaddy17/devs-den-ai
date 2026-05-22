import { cn } from '../../utils/helpers';

export default function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('shimmer rounded-lg', className)}
      {...props}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="glass rounded-xl p-6 space-y-4">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="glass rounded-xl p-6 space-y-4">
      <Skeleton className="h-4 w-1/4" />
      <div className="flex items-end gap-2 h-40">
        {[40, 65, 45, 80, 55, 70, 35].map((h, i) => (
          <Skeleton key={i} className="flex-1" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
