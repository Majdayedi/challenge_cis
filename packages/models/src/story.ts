export type StatKey = 'courage' | 'logic' | 'kindness';

export interface StoryChoice {
  id: string;
  label: string;
  leadsTo: string;
  effects?: Partial<Record<StatKey, number>>;
  requires?: Partial<Record<StatKey, number>>;
}

export interface StoryNode {
  id: string;
  title: string;
  text: string;
  image?: string;
  audio?: string;
  choices: StoryChoice[];
  ending?: boolean;
  tags?: string[];
}

export interface Story {
  id: string;
  title: string;
  synopsis: string;
  startNodeId: string;
  nodes: StoryNode[];
  stats?: Record<StatKey, { label: string; initial: number }>;
  version: string;
}

export interface Progress {
  storyId: string;
  currentNodeId: string;
  stats: Record<StatKey, number>;
  visitedNodes: string[];
  createdAt: string;
  updatedAt: string;
}
