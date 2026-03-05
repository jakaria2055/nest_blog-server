import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, createBlogDto: CreateBlogDto) {
    const blog = await this.prisma.blog.create({
      data: {
        ...createBlogDto,
        authorId: userId,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
    });
    return blog;
  }

  async findAll() {
    const blogs = await this.prisma.blog.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
        _count: {
          select: { comments: true },
        },
      },
    });
    return blogs;
  }

  async findOne(id: number) {
    const blog = await this.prisma.blog.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        comments: {
          include: {
            author: {
              select: {
                id: true,
                username: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!blog) {
      throw new NotFoundException(`Blog with ID ${id} not found`);
    }

    return blog;
  }

  async update(userId: number, blogId: number, updateBlogDto: UpdateBlogDto) {
    // Check if blog exists and user owns it
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) {
      throw new NotFoundException(`Blog with ID ${blogId} not found`);
    }

    if (blog.authorId !== userId) {
      throw new ForbiddenException('You can only update your own blogs');
    }

    const updatedBlog = await this.prisma.blog.update({
      where: { id: blogId },
      data: updateBlogDto,
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    return updatedBlog;
  }

  async remove(userId: number, blogId: number) {
    // Check if blog exists and user owns it
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) {
      throw new NotFoundException(`Blog with ID ${blogId} not found`);
    }

    if (blog.authorId !== userId) {
      throw new ForbiddenException('You can only delete your own blogs');
    }

    await this.prisma.blog.delete({
      where: { id: blogId },
    });

    return { message: 'Blog deleted successfully' };
  }
}
