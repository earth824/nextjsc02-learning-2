import { fetchAlbum, fetchPhoto, fetchUser } from '@/libs/data';
import { Suspense } from 'react';

export default async function AlbumPage() {
  // const albums = await fetchAlbum(); // 1s
  // const photos = await fetchPhoto(); // 3s
  // const users = await fetchUser(); // 1s

  // const [albums, photos, users] = await Promise.all([
  //   fetchAlbum(),
  //   fetchPhoto(),
  //   fetchUser()
  // ]);

  return (
    <div>
      <Suspense fallback={<>Loading ...</>}>
        <AlbumList />
      </Suspense>
      <p>---------------</p>
      <Suspense fallback={<>Loading ...</>}>
        <PhotoList />
      </Suspense>
      <p>---------------</p>
      <Suspense fallback={<>Loading ...</>}>
        <UserList />
      </Suspense>
    </div>
  );
}

async function UserList() {
  const users = await fetchUser();
  return (
    <div>
      {users.slice(0, 2).map((user: any) => (
        <p>{user.name}</p>
      ))}
    </div>
  );
}

async function AlbumList() {
  const albums = await fetchAlbum();
  return (
    <div>
      {albums.slice(0, 2).map((album: any) => (
        <p>{album.title}</p>
      ))}
    </div>
  );
}

async function PhotoList() {
  const photos = await fetchPhoto();
  return (
    <div>
      {photos.slice(0, 2).map((photo: any) => (
        <p>{photo.title}</p>
      ))}
    </div>
  );
}
