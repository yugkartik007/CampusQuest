import type { ReactNode } from 'react';
import compass from '../../../../../assets/sprites/quest-compass.png';
import RetroCard from '../RetroCard';
import '../../styles/retro-states.css';

export type RetroSkeletonView = 'map' | 'eats' | 'profile' | 'leaderboard';

export interface SkeletonBlockProps {
  className?: string;
  accent?: boolean;
  width?: string;
  height?: string;
}

export function SkeletonBlock({
  className = '',
  accent = false,
  width,
  height,
}: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      style={{ width, height }}
      className={['retro-skel-block', accent && 'retro-skel-block--accent', className]
        .filter(Boolean)
        .join(' ')}
    />
  );
}

export interface SkeletonTextProps {
  lines?: number;
  className?: string;
}

const LINE_WIDTHS = ['w-full', 'w-5/6', 'w-2/3', 'w-4/5'] as const;

export function SkeletonText({ lines = 3, className = '' }: SkeletonTextProps) {
  const safeCount = Math.max(1, lines);
  return (
    <div aria-hidden="true" className={['space-y-2', className].filter(Boolean).join(' ')}>
      {Array.from({ length: safeCount }, (_, index) => (
        <SkeletonBlock key={index} className={`h-3.5 ${LINE_WIDTHS[index % LINE_WIDTHS.length]}`} />
      ))}
    </div>
  );
}

export function SkeletonBadge({ className = 'w-20 h-6' }: { className?: string }) {
  return <SkeletonBlock aria-hidden="true" accent className={className} />;
}

export function SkeletonAvatar({
  sizeClass = 'h-14 w-14',
  children,
}: {
  sizeClass?: string;
  children?: ReactNode;
}) {
  return (
    <div aria-hidden="true" className={`retro-skel-avatar ${sizeClass}`}>
      {children ?? <SkeletonBlock className="h-3/5 w-3/5" />}
    </div>
  );
}

export function MapSkeleton({ label = 'Loading Campus & Jhalwa Map...' }: { label?: string }) {
  return (
    <section role="status" aria-busy="true" aria-label={label} className="space-y-4">
      <span className="sr-only">{label}</span>

      {/* Top filter controls bar skeleton */}
      <div className="flex flex-wrap items-center gap-2">
        <SkeletonBlock className="h-10 min-w-0 flex-1 basis-48" />
        <SkeletonBadge className="h-10 w-20" />
        <SkeletonBadge className="h-10 w-24" />
        <SkeletonBadge className="h-10 w-20 hidden sm:block" />
      </div>

      {/* Main map canvas + side control/preview strip */}
      <RetroCard className="p-3 sm:p-4">
        <div className="retro-skel-map-canvas flex min-h-[16rem] flex-col items-center justify-center gap-3 p-4 sm:min-h-[22rem]">
          <div className="retro-skel-radar border-3 border-pixel bg-card p-3 shadow-[4px_4px_var(--shadow)]">
            <img src={compass} alt="" className="sprite h-10 w-10" />
          </div>
          <div className="border-2 border-pixel bg-card px-3 py-1.5 shadow-[2px_2px_var(--pixel)]">
            <p className="font-pixel text-[10px] text-ink sm:text-xs">SCANNING JHALWA MAP...</p>
          </div>
        </div>

        {/* Bottom pin summary strip skeleton */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[var(--shadow)] pt-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <SkeletonAvatar sizeClass="h-11 w-11" />
            <div className="min-w-0 flex-1 space-y-2">
              <SkeletonBlock className="h-4 w-44 max-w-full" />
              <SkeletonBlock className="h-3 w-32 max-w-full" />
            </div>
          </div>
          <SkeletonBadge className="h-9 w-28" />
        </div>
      </RetroCard>
    </section>
  );
}

export function EatsSkeleton({
  count = 4,
  label = 'Loading food spots and local places...',
}: {
  count?: number;
  label?: string;
}) {
  const cardCount = Math.max(1, count);
  return (
    <section role="status" aria-busy="true" aria-label={label} className="space-y-4">
      <span className="sr-only">{label}</span>

      {/* Search & filter row placeholder */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <SkeletonBlock className="h-11 min-w-0 flex-1 basis-52" />
        <SkeletonBadge className="h-11 w-16" />
        <SkeletonBadge className="h-11 w-20" />
        <SkeletonBadge className="h-11 w-24 hidden sm:block" />
      </div>

      {/* Scrollable PlaceCard skeleton grid */}
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {Array.from({ length: cardCount }, (_, idx) => (
          <li key={idx}>
            <RetroCard as="article" className="flex items-center gap-3 p-3 sm:p-4">
              <SkeletonAvatar sizeClass="h-20 w-20 sm:h-24 sm:w-24" />
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <SkeletonBadge className="h-5 w-16" />
                  <SkeletonBlock className="h-4 w-14" />
                </div>
                <SkeletonBlock className="h-5 w-4/5" />
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <SkeletonBlock className="h-3.5 w-24" />
                  <SkeletonBlock className="h-3.5 w-20" />
                </div>
              </div>
            </RetroCard>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProfileSkeleton({ label = 'Loading explorer profile...' }: { label?: string }) {
  return (
    <section role="status" aria-busy="true" aria-label={label} className="space-y-5">
      <span className="sr-only">{label}</span>

      {/* Header + Avatar + XP Bar */}
      <RetroCard className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <SkeletonAvatar sizeClass="h-16 w-16 sm:h-20 sm:w-20" />
          <div className="min-w-0 flex-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <SkeletonBlock className="h-5 w-44 max-w-full" />
              <SkeletonBadge className="h-5 w-20" />
            </div>
            <SkeletonBlock className="h-3.5 w-64 max-w-full" />
          </div>
        </div>

        {/* Segmented RPG XP bar */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between gap-2">
            <SkeletonBlock className="h-3.5 w-24" />
            <SkeletonBlock className="h-3.5 w-16" />
          </div>
          <div className="retro-skel-xp-track" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} className="retro-skel-xp-pip" style={{ opacity: i < 6 ? 1 : 0.25 }} />
            ))}
          </div>
        </div>
      </RetroCard>

      {/* Quest & Badge grid placeholders */}
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, idx) => (
          <RetroCard key={idx} as="article" className="flex items-start gap-3">
            <SkeletonAvatar sizeClass="h-12 w-12" />
            <div className="min-w-0 flex-1 space-y-2">
              <SkeletonBlock className="h-4 w-3/4" />
              <SkeletonText lines={2} />
            </div>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}

export function LeaderboardSkeleton({
  count = 5,
  label = 'Loading campus leaderboard...',
}: {
  count?: number;
  label?: string;
}) {
  const rowCount = Math.max(1, count);
  return (
    <section role="status" aria-busy="true" aria-label={label} className="space-y-3">
      <span className="sr-only">{label}</span>

      <RetroCard className="p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2 border-b-2 border-dashed border-[var(--shadow)] pb-2.5">
          <SkeletonBlock className="h-4 w-36" />
          <SkeletonBadge className="h-5 w-20" />
        </div>

        <ul className="space-y-2.5">
          {Array.from({ length: rowCount }, (_, idx) => (
            <li
              key={idx}
              className="flex items-center justify-between gap-3 border-2 border-pixel bg-surface p-2.5 sm:p-3"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                <SkeletonBlock accent={idx < 3} className="h-8 w-8 shrink-0" />
                <SkeletonAvatar sizeClass="h-10 w-10" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <SkeletonBlock className="h-4 w-36 max-w-full" />
                  <SkeletonBlock className="h-3 w-20" />
                </div>
              </div>
              <SkeletonBadge className="h-7 w-16 shrink-0 sm:w-20" />
            </li>
          ))}
        </ul>
      </RetroCard>
    </section>
  );
}

export interface RetroSkeletonProps {
  view: RetroSkeletonView;
  count?: number;
  label?: string;
}

export default function RetroSkeleton({ view, count, label }: RetroSkeletonProps) {
  switch (view) {
    case 'map':
      return <MapSkeleton label={label} />;
    case 'eats':
      return <EatsSkeleton count={count} label={label} />;
    case 'profile':
      return <ProfileSkeleton label={label} />;
    case 'leaderboard':
      return <LeaderboardSkeleton count={count} label={label} />;
  }
}
