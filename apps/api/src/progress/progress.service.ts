import { Injectable } from '@nestjs/common';
import { Progress, StatKey } from '@storybook-3d/models';

@Injectable()
export class ProgressService {
  // In-memory storage (replace with database in production)
  private progressStore: Map<string, Progress> = new Map();

  save(progress: Progress): Progress {
    progress.updatedAt = new Date().toISOString();
    if (!progress.createdAt) {
      progress.createdAt = progress.updatedAt;
    }
    this.progressStore.set(progress.storyId, progress);
    return progress;
  }

  find(storyId: string): Progress | null {
    return this.progressStore.get(storyId) || null;
  }

  delete(storyId: string): boolean {
    return this.progressStore.delete(storyId);
  }
}
