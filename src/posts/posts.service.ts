import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
//import { Post } from './interfaces/post.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from './entities/post.entity';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { User, UserRole } from 'src/auth/entities/user.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async findAll(): Promise<Post[]> {
    return this.postsRepository.find({
      relations: ['authorName'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOneId(id: number): Promise<Post> {
    const singlePost = await this.postsRepository.findOne({
      where: { id },
      relations: ['authorName'],
    });

    if (!singlePost) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    return singlePost;
  }

  async create(createPostData: CreatePostDto, authorName: User): Promise<Post> {
    const newlyCreateedPost = this.postsRepository.create({
      title: createPostData.title,
      content: createPostData.content,
      authorName
    });

    return this.postsRepository.save(newlyCreateedPost);
  }

  async update(id: number, updatePostData: UpdatePostDto, user : User): Promise<Post> {
    const findPostToUpdate = await this.findOneId(id);

    if (findPostToUpdate.authorName.id !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException(`You are not authorized to update this post`)
    }

    if (updatePostData.title) {
      findPostToUpdate.title = updatePostData.title;
    }
    if (updatePostData.content) {
      findPostToUpdate.content = updatePostData.content;
    }

    return this.postsRepository.save(findPostToUpdate);
  }

  async remove(id: number): Promise<void> {
    const findPostToDelete = await this.findOneId(id);
    await this.postsRepository.remove(findPostToDelete);
  }
}
