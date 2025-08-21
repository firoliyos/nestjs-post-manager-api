import { PostsService } from './../posts.service';
import {
  ArgumentMetadata,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class PostExistsPipe implements PipeTransform {
  constructor(private readonly postsService: PostsService) {}

  transform(value: any, metadata: ArgumentMetadata) {
    try {
      this.postsService.findOneId(value);
    } catch (error) {
      throw new NotFoundException(`Post with ID ${value} not found`);
    }

    return value;
  }
}
