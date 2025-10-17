import { Module } from '@nestjs/common';
import { StoriesModule } from './stories/stories.module';
import { ProgressModule } from './progress/progress.module';

@Module({
  imports: [StoriesModule, ProgressModule],
})
export class AppModule {}
