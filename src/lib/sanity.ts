import { client, queries } from '@/sanity/client';

async function safeFetch(query: string) {
  if (!client) return [];
  try {
    return await client.fetch(query);
  } catch {
    return [];
  }
}

export async function getPosts() {
  return safeFetch(queries.posts);
}

export async function getTestimonials() {
  return safeFetch(queries.testimonials);
}

export async function getCourses() {
  return safeFetch(queries.courses);
}

export async function getBooks() {
  return safeFetch(queries.books);
}

export async function getDownloadables() {
  return safeFetch(queries.downloadables);
}

export async function getNewsletters() {
  return safeFetch(queries.newsletters);
}

export async function getTeam() {
  return safeFetch(queries.team);
}
