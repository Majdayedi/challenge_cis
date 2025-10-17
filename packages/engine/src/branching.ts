import { Story, StoryNode, StoryChoice, StatKey } from '@storybook-3d/models';

/**
 * Get a story node by its ID
 */
export function getNode(story: Story, id: string): StoryNode | undefined {
  return story.nodes.find((n) => n.id === id);
}

/**
 * Apply stat effects from a choice to current stats
 */
export function applyEffects(
  stats: Record<StatKey, number>,
  effects?: Partial<Record<StatKey, number>>
): Record<StatKey, number> {
  if (!effects) return stats;
  const copy = { ...stats };
  for (const k in effects) {
    const key = k as StatKey;
    copy[key] = (copy[key] ?? 0) + (effects[key] ?? 0);
  }
  return copy;
}

/**
 * Check if a choice can be selected based on stat requirements
 */
export function canSelect(stats: Record<StatKey, number>, choice: StoryChoice): boolean {
  if (!choice.requires) return true;
  return Object.entries(choice.requires).every(([k, v]) => {
    const key = k as StatKey;
    return (stats[key] ?? 0) >= (v ?? 0);
  });
}

/**
 * Filter choices that are available based on current stats
 */
export function getAvailableChoices(
  stats: Record<StatKey, number>,
  choices: StoryChoice[]
): StoryChoice[] {
  return choices.filter((c) => canSelect(stats, c));
}

/**
 * Initialize stats from a story
 */
export function initializeStats(story: Story): Record<StatKey, number> {
  const stats: Record<StatKey, number> = {
    courage: story.stats?.courage?.initial ?? 0,
    logic: story.stats?.logic?.initial ?? 0,
    kindness: story.stats?.kindness?.initial ?? 0,
  };
  return stats;
}
