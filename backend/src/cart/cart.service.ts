import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getCart(userId: string) {
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: true } } },
    });
    if (!cart) cart = await this.prisma.cart.create({ data: { userId }, include: { items: { include: { product: true } } } });
    return cart;
  }

  async addItem(userId: string, productId: string, quantity = 1) {
    const cart = await this.getCart(userId);
    const existing = cart.items.find((i) => i.productId === productId);
    if (existing) {
      await this.prisma.cartItem.update({ where: { id: existing.id }, data: { quantity: existing.quantity + quantity } });
    } else {
      await this.prisma.cartItem.create({ data: { cartId: cart.id, productId, quantity } });
    }
    return this.getCart(userId);
  }

  async removeItem(userId: string, itemId: string) {
    const cart = await this.getCart(userId);
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) throw new NotFoundException();
    await this.prisma.cartItem.delete({ where: { id: itemId } });
    return this.getCart(userId);
  }
}
