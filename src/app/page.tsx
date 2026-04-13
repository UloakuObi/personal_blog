import prisma from "@/lib/prisma"

export default async function Home() {
  const users = await prisma.user.findMany()

  const posts = await prisma.post.findMany({
    include: {
      author: true,
    },
  });

  return (
    <div className="flex flex-col flex-1 items-center min-h-screen 
      justify-center bg-zinc-50 font-sans dark:bg-black border border-red-500">

      <h1 className="text-4xl font-bold mb-8 text-[#333333]">
        Superblog
      </h1>
      <pre>
        {JSON.stringify(users)}
      </pre>
      <div className="border border-red-500 text-wrap">
        <p>
          {JSON.stringify(posts)}
      </p>
      </div>
    </div>
  );
}
