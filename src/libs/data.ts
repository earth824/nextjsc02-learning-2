import { simulateLoading } from './utils';

async function sanitizeFetch(url: string) {
  return fetch(url).then(result => result.json());
}

export async function fetchAlbum() {
  await simulateLoading(1);
  return sanitizeFetch('https://jsonplaceholder.typicode.com/albums');
}

export async function fetchPhoto() {
  await simulateLoading(5);
  return sanitizeFetch('https://jsonplaceholder.typicode.com/photos');
}

export async function fetchUser() {
  await simulateLoading(3);
  return sanitizeFetch('https://jsonplaceholder.typicode.com/users');
}
