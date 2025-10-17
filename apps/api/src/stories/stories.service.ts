import { Injectable } from '@nestjs/common';
import { Story } from '@storybook-3d/models';
import mysteryNotebook from './demo/mystery-notebook.json';
import epicQuest from './demo/epic-quest.json';

@Injectable()
export class StoriesService {
  private stories: Map<string, Story> = new Map();

  constructor() {
    // Load demo stories
    this.stories.set('mystery-notebook', mysteryNotebook as Story);
    this.stories.set('epic-quest', epicQuest as Story);
  }

  findAll(): Array<{ id: string; title: string; synopsis: string; version: string }> {
    return Array.from(this.stories.values()).map((s) => ({
      id: s.id,
      title: s.title,
      synopsis: s.synopsis,
      version: s.version,
    }));
  }

  findOne(id: string): Story | null {
    return this.stories.get(id) || null;
  }
}
