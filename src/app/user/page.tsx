import Search from '@/components/search';
import Username from '@/components/username';
import Wallet from '@/components/wallet';
import prisma from '@/libs/prisma';
import { randomUUID } from 'crypto';
import { Suspense } from 'react';

export default async function UserPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { searchTerm } = await searchParams;

  const users = await prisma.user.findMany({
    where: { name: { contains: searchTerm, mode: 'insensitive' } }
  });

  return (
    <div className="p-16">
      <Search />
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
      <div className="flex justify-between">
        {/* <Suspense fallback={<p>Loading ...</p>}>
          <Username />
        </Suspense> */}
        {/* <Suspense fallback={<p>Loading ...</p>}>
          <Wallet />
        </Suspense> */}
      </div>
    </div>
  );
}
