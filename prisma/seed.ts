import { PrismaClient } from "@/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import "dotenv/config";
import fs from "fs"

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // 1. Create (or find) the user first
  const user = await prisma.user.upsert({
    where: { email: 'paulina@email.com' },
    update: {},
    create: {
      email: 'paulina@email.com',
      name: 'Paulina',
    },
  });

  const posts = JSON.parse(fs.readFileSync('./newData.json', 'utf-8'));

  for (const post of posts) {
    await prisma.post.create({
      data: {
        title: post.title,
        slug: post.slug,
        content: post.content,
        description: post.description,
        published: true,
        publishedAt: post.publishedAt,
        authorId: user.id 
      },
    });
  }
}

main()