import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { env } from "../config/env";

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async createCheckout(userId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: true } } },
    });
    if (!cart?.items.length) throw new BadRequestException("Cart is empty");

    const total = cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    const order = await this.prisma.order.create({
      data: {
        userId,
        total,
        items: { create: cart.items.map((i) => ({ productId: i.productId, quantity: i.quantity, price: i.product.price })) },
      },
    });

    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    return { orderId: order.id };
  }

  async webhook(body: any, signature: string) {
    if (body.meta?.event_name === "order_created") {
      const lemonId = body.data.id;
      const email = body.data.attributes.user_email;
      const name = body.data.attributes.user_name;

      const order = await this.prisma.order.findFirst({
        where: { OR: [{ lemonId }, { email }] },
      });
      if (order) {
        await this.prisma.order.update({
          where: { id: order.id },
          data: { status: "paid", lemonId, email, name },
        });
      }
    }
    return { received: true };
  }
}
