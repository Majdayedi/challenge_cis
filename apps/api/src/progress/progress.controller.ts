import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProgressService } from './progress.service';
import { Progress } from '@storybook-3d/models';

@ApiTags('progress')
@Controller('progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get(':storyId')
  @ApiOperation({ summary: 'Get saved progress for a story' })
  getProgress(@Param('storyId') storyId: string) {
    const progress = this.progressService.find(storyId);
    return progress || { message: 'No saved progress found' };
  }

  @Post()
  @ApiOperation({ summary: 'Save progress for a story' })
  saveProgress(@Body() progress: Progress) {
    return this.progressService.save(progress);
  }

  @Delete(':storyId')
  @ApiOperation({ summary: 'Delete saved progress' })
  deleteProgress(@Param('storyId') storyId: string) {
    const deleted = this.progressService.delete(storyId);
    return { deleted, message: deleted ? 'Progress deleted' : 'No progress found' };
  }
}
