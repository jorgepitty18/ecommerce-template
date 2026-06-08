export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInt(process.env.BACKEND_PORT || "4000"),

  database: { url: process.env.DATABASE_URL! },

  redis: { url: process.env.REDIS_URL || "redis://localhost:6379/0" },

  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    serviceRole: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  },

  jwt: {
    secret: process.env.JWT_SECRET || "change-me",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },

  lemonSqueezy: {
    apiKey: process.env.LEMONSQUEEZY_API_KEY!,
    storeId: process.env.LEMONSQUEEZY_STORE_ID!,
    webhookSecret: process.env.LEMONSQUEEZY_WEBHOOK_SECRET!,
  },
};
