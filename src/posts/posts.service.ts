import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from './interfaces/post.interface';

@Injectable()
export class PostsService {
  private posts: Post[] = [
    {
      id: 1,
      title: 'First ',
      content: 'First post content',
      authorName: 'Firaol',
      createdAt: new Date(),
    },
  ];

  findAll(): Post[] {
    return this.posts;
  }

  findOneId(id: number): Post {
    const singlePost = this.posts.find((post) => post.id === id);
    if (!singlePost) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    return singlePost;
  }

  create(createPostData: Omit<Post, 'id' | 'createdAt'>): Post {
    const newPost: Post = {
      id: this.posts.length + 1,
      ...createPostData,
      createdAt: new Date(),
    };
    this.posts.push(newPost);
    return newPost;
  }

  update(id: number, updatePostData: Partial<Omit <Post, 'id' | 'createdAt'>>): Post {
    const postIndex = this.posts.findIndex((post) => post.id === id);
    if (postIndex === -1) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    this.posts[postIndex] = { ...this.posts[postIndex],
        ...updatePostData,
    updatedAt: new Date() 
    }

    return this.posts[postIndex];
    
  }

  remove(id: number) : {message : string} {
    const postIndex = this.posts.findIndex(post=> post.id === id)
    if(postIndex === -1 ) {
        throw new NotFoundException(`Post with ID ${id} is not found`)
    }

    this.posts.splice(postIndex, 1)

    return {message: `Post with ID ${id} has been deleted`}
  }
}
