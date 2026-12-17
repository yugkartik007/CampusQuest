import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import EmptyStateCard from './EmptyStateCard';
import RetroSkeleton, {
  EatsSkeleton,
  LeaderboardSkeleton,
  MapSkeleton,
  ProfileSkeleton,
  SkeletonAvatar,
  SkeletonBadge,
  SkeletonBlock,
  SkeletonText,
} from './RetroSkeleton';

describe('RetroSkeleton', () => {
  it('renders accessible status and busy attributes across all 4 view presets', () => {
    for (const view of ['map', 'eats', 'profile', 'leaderboard'] as const) {
      const html = renderToStaticMarkup(<RetroSkeleton view={view} />);
      expect(html).toContain('role="status"');
      expect(html).toContain('aria-busy="true"');
      expect(html).toContain('retro-skel-block');
    }
  });

  it('renders Map, Eats, Profile, and Leaderboard structural skeletons cleanly', () => {
    const mapHtml = renderToStaticMarkup(<MapSkeleton />);
    expect(mapHtml).toContain('retro-skel-map-canvas');
    expect(mapHtml).toContain('SCANNING JHALWA MAP...');

    const eatsHtml = renderToStaticMarkup(<EatsSkeleton count={3} />);
    expect(eatsHtml.match(/<li/g)?.length).toBe(3);

    const profileHtml = renderToStaticMarkup(<ProfileSkeleton />);
    expect(profileHtml).toContain('retro-skel-xp-track');

    const leaderboardHtml = renderToStaticMarkup(<LeaderboardSkeleton count={4} />);
    expect(leaderboardHtml.match(/<li/g)?.length).toBe(4);
  });

  it('renders composable base skeleton primitives', () => {
    const html = renderToStaticMarkup(
      <div>
        <SkeletonBlock width="120px" height="16px" />
        <SkeletonText lines={2} />
        <SkeletonBadge />
        <SkeletonAvatar />
      </div>,
    );
    expect(html).toContain('width:120px');
    expect(html).toContain('retro-skel-block--accent');
    expect(html).toContain('retro-skel-avatar');
  });
});

describe('EmptyStateCard', () => {
  it('renders tailored IIITA/CampusQuest copy and action buttons for all 4 presets', () => {
    const mapHtml = renderToStaticMarkup(<EmptyStateCard preset="map" onAction={vi.fn()} />);
    expect(mapHtml).toContain('No Pins on This Route');
    expect(mapHtml).toContain('Reset Filters');
    expect(mapHtml).toContain('nes-container');
    expect(mapHtml).toContain('nes-btn');

    const eatsHtml = renderToStaticMarkup(<EmptyStateCard preset="eats" onAction={vi.fn()} />);
    expect(eatsHtml).toContain('Stall Not Found');
    expect(eatsHtml).toContain('Clear Search');

    const profileHtml = renderToStaticMarkup(<EmptyStateCard preset="profile" actionHref="/map" />);
    expect(profileHtml).toContain('Quest Log Is Empty');
    expect(profileHtml).toContain('href="/map"');
    expect(profileHtml).toContain('Explore Map');

    const lbHtml = renderToStaticMarkup(<EmptyStateCard preset="leaderboard" onAction={vi.fn()} />);
    expect(lbHtml).toContain('No Rankings Yet');
    expect(lbHtml).toContain('Retry');
  });

  it('supports custom headline, description, icon, and secondary action overrides', () => {
    const html = renderToStaticMarkup(
      <EmptyStateCard
        title="Custom Offline State"
        description="Reconnect to Campus Wi-Fi and try again."
        icon={<span>!</span>}
        actionLabel="Retry Now"
        onAction={vi.fn()}
        secondaryActionLabel="View Cached Spots"
        onSecondaryAction={vi.fn()}
      />,
    );

    expect(html).toContain('Custom Offline State');
    expect(html).toContain('Reconnect to Campus Wi-Fi and try again.');
    expect(html).toContain('Retry Now');
    expect(html).toContain('View Cached Spots');
  });
});
