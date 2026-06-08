import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      name: "Curso JavaScript Avanzado",
      slug: "curso-javascript-avanzado",
      description: "Aprende closures, prototipos, async/await y patrones de diseño en JavaScript.",
      price: 2999,
      images: ["https://placehold.co/600x400/1DB954/fff?text=JS"],
      category: "Cursos",
      tags: ["javascript", "programacion"],
      stock: 999,
      published: true,
    },
    {
      name: "Plantilla Next.js + Stripe",
      slug: "plantilla-nextjs-stripe",
      description: "Template listo para vender productos digitales con Next.js y Stripe.",
      price: 4999,
      compareAt: 9999,
      images: ["https://placehold.co/600x400/6366f1/fff?text=Template"],
      category: "Plantillas",
      tags: ["nextjs", "stripe", "template"],
      stock: 999,
      published: true,
    },
    {
      name: "Ebook: Arquitectura Limpia",
      slug: "ebook-arquitectura-limpia",
      description: "Guía práctica de arquitectura limpia para aplicaciones web modernas.",
      price: 1499,
      images: ["https://placehold.co/600x400/f59e0b/fff?text=Ebook"],
      category: "Ebooks",
      tags: ["ebook", "arquitectura"],
      stock: 999,
      published: true,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log("✅ Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
