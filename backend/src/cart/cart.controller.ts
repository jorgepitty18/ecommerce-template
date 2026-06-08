import { Controller, Post, Get, UseGuards, Req, Body, Delete, Param } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { CartService } from "./cart.service";

@Controller("cart")
@UseGuards(AuthGuard("jwt"))
export class CartController {
  constructor(private cart: CartService) {}

  @Get()
  getCart(@Req() req) {
    return this.cart.getCart(req.user.id);
  }

  @Post("add")
  addItem(@Req() req, @Body() body: { productId: string; quantity?: number }) {
    return this.cart.addItem(req.user.id, body.productId, body.quantity);
  }

  @Delete("item/:id")
  removeItem(@Req() req, @Param("id") itemId: string) {
    return this.cart.removeItem(req.user.id, itemId);
  }
}
