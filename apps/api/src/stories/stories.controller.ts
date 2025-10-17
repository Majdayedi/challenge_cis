import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { StoriesService } from './stories.service';

@ApiTags('stories')
@Controller('stories')
export class StoriesController {
  constructor(private readonly storiesService: StoriesService) {}

  @Get()
  @ApiOperation({ summary: 'List all stories' })
  @ApiResponse({ status: 200, description: 'Returns story metadata list' })
  list() {
    return this.storiesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get full story by ID' })
  @ApiResponse({ status: 200, description: 'Returns complete story with all nodes' })
  @ApiResponse({ status: 404, description: 'Story not found' })
  get(@Param('id') id: string) {
    const story = this.storiesService.findOne(id);
    if (!story) {
      throw new NotFoundException(`Story with id "${id}" not found`);
    }
    return story;
  }
}
