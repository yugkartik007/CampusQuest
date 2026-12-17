import type { ReactNode } from 'react';
import backpack from '../../../../../assets/sprites/fresher-backpack.png';
import compass from '../../../../../assets/sprites/explorer-compass.png';
import chai from '../../../../../assets/sprites/kulhad-chai.png';
import coin from '../../../../../assets/sprites/xp-coin.png';
import RetroButton, { type RetroButtonProps } from '../RetroButton';
import RetroCard from '../RetroCard';
import '../../styles/retro-states.css';

export type EmptyStatePreset = 'map' | 'eats' | 'profile' | 'leaderboard';

interface PresetConfig {
  sprite: string;
  title: string;
  description: string;
  actionLabel: string;
}

const EMPTY_PRESETS: Record<EmptyStatePreset, PresetConfig> = {
  map: {
    sprite: compass,
    title: 'No Pins on This Route',
    description: 'No campus spots or Jhalwa stalls match your active map filters right now.',
    actionLabel: 'Reset Filters',
  },
  eats: {
    sprite: chai,
    title: 'Stall Not Found',
    description: 'No food spots around BH-1, SAC, or Jhalwa Chauraha matched that search.',
    actionLabel: 'Clear Search',
  },
  profile: {
    sprite: backpack,
    title: 'Quest Log Is Empty',
    description:
      'Scout a chai corner, drop a map pin, or log a late-night run to earn your first XP.',
    actionLabel: 'Explore Map',
  },
  leaderboard: {
    sprite: coin,
    title: 'No Rankings Yet',
    description:
      'No IIITA explorers have scored XP for this week yet. Check in at a spot to claim #1!',
    actionLabel: 'Retry',
  },
};

export interface EmptyStateCardProps {
  /** View preset providing IIITA/CampusQuest copy, pixel sprite, and default CTA label. */
  preset?: EmptyStatePreset;
  /** Custom headline overriding the preset title. */
  title?: string;
  /** Custom helper copy overriding the preset description. */
  description?: string;
  /** Custom icon node (pixel sprite img or emoji) overriding the preset sprite. */
  icon?: ReactNode;
  /** Primary action button text; defaults to the preset label when onAction or actionHref is passed. */
  actionLabel?: string;
  /** Click callback for the primary action button. */
  onAction?: () => void;
  /** Optional href if the primary action should navigate as a styled link. */
  actionHref?: string;
  /** NES button variant for the primary action. */
  actionVariant?: RetroButtonProps['variant'];
  /** Optional secondary button text. */
  secondaryActionLabel?: string;
  /** Optional secondary click callback. */
  onSecondaryAction?: () => void;
  /** Additional classes for container customization. */
  className?: string;
}

export default function EmptyStateCard({
  preset = 'eats',
  title,
  description,
  icon,
  actionLabel,
  onAction,
  actionHref,
  actionVariant = 'primary',
  secondaryActionLabel,
  onSecondaryAction,
  className = '',
}: EmptyStateCardProps) {
  const defaults = EMPTY_PRESETS[preset];
  const resolvedTitle = title ?? defaults.title;
  const resolvedDescription = description ?? defaults.description;
  const resolvedActionLabel = actionLabel ?? defaults.actionLabel;
  const hasPrimaryAction = Boolean(onAction || actionHref);

  return (
    <RetroCard
      as="section"
      aria-label={resolvedTitle}
      className={[
        'retro-empty-card flex flex-col items-center px-4 py-7 text-center sm:px-8 sm:py-9',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="retro-empty-art mb-4" aria-hidden="true">
        {icon ?? <img src={defaults.sprite} alt="" className="sprite h-12 w-12 object-contain" />}
      </div>

      <h3 className="text-xs leading-relaxed text-ink sm:text-sm">{resolvedTitle}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{resolvedDescription}</p>

      {(hasPrimaryAction || (secondaryActionLabel && onSecondaryAction)) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {actionHref ? (
            <a
              href={actionHref}
              onClick={onAction}
              className={`nes-btn retro-button ${actionVariant !== 'default' ? `is-${actionVariant}` : ''} m-0 whitespace-nowrap`}
            >
              {resolvedActionLabel}
            </a>
          ) : (
            hasPrimaryAction && (
              <RetroButton
                variant={actionVariant}
                onClick={onAction}
                className="m-0 whitespace-nowrap"
              >
                {resolvedActionLabel}
              </RetroButton>
            )
          )}

          {secondaryActionLabel && onSecondaryAction && (
            <RetroButton onClick={onSecondaryAction} className="m-0 whitespace-nowrap">
              {secondaryActionLabel}
            </RetroButton>
          )}
        </div>
      )}
    </RetroCard>
  );
}
