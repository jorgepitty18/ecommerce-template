import { Controller, Post, Body, Headers, Get, UseGuards, Req } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { PaymentsService } from "./payments.service";

@Controller("payments")
export class PaymentsController {
  constructor(private payments: PaymentsService) {}

  @UseGuards(AuthGuard("jwt"))
  @Post("checkout")
  createCheckout(@Req() req) {
    return this.payments.createCheckout(req.user.id);
  }

  @Post("webhook")
  webhook(@Body() body: any, @Headers("x-signature") signature: string) {
    return this.payments.webhook(body, signature);
  }
}
