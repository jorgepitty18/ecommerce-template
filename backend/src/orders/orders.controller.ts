import { Controller, Get, Post, UseGuards, Req } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { OrdersService } from "./orders.service";

@Controller("orders")
@UseGuards(AuthGuard("jwt"))
export class OrdersController {
  constructor(private orders: OrdersService) {}

  @Get()
  findAll(@Req() req) {
    return this.orders.findAll(req.user.id);
  }

  @Post("checkout")
  checkout(@Req() req) {
    return this.orders.checkout(req.user.id);
  }
}
