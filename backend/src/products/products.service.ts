import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.product.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
  }

  async findBySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug, published: true },
      include: { reviews: { include: { user: true } } },
    });
    if (!product) throw new NotFoundException();
    return product;
  }
}
