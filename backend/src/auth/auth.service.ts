import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../prisma/prisma.service";
import { createClient } from "@supabase/supabase-js";
import { env } from "../config/env";

@Injectable()
export class AuthService {
  private supabase = createClient(env.supabase.url, env.supabase.serviceRole);

  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register(email: string, password: string, name?: string) {
    const { data, error } = await this.supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) throw new UnauthorizedException(error.message);

    const user = await this.prisma.user.create({
      data: { id: data.user.id, email, name },
    });
    return { token: this.jwt.sign({ sub: user.id }), user };
  }

  async login(email: string, password: string) {
    const { data, error } = await createClient(
      env.supabase.url, env.supabase.anonKey,
    ).auth.signInWithPassword({ email, password });

    if (error) throw new UnauthorizedException(error.message);
    const user = await this.prisma.user.findUnique({ where: { id: data.user.id } });
    return { token: this.jwt.sign({ sub: user.id }), user };
  }

  async me(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      include: { cart: { include: { items: { include: { product: true } } } } },
    });
  }
}
