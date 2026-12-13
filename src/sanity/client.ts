import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

// Only create the client when a projectId is present, so a missing/empty
// env var degrades gracefully (fallback content) instead of crashing the build.
export const hasSanity = Boolean(projectId);

export const client = hasSanity
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: process.env.NODE_ENV === 'production',
    })
  : null;

const builder = hasSanity ? createImageUrlBuilder({ projectId, dataset }) : null;

export function urlFor(source: any) {
  if (builder) return builder.image(source);
  // Safe fully-chainable stub so .width().height().url() never crashes
  const chain: any = {
    width: () => chain,
    height: () => chain,
    url: () => '',
  };
  return chain;
}

// GROQ queries
export const queries = {
  posts: `*[_type == "post"] | order(publishedAt desc) {
    _id, title, slug, coverImage, excerpt, category, author, publishedAt
  }`,
  testimonials: `*[_type == "testimonial"] | order(_createdAt desc) [0...9] {
    _id, name, location, area, quote, avatar, rating
  }`,
  courses: `*[_type == "course"] | order(order asc) {
    _id, title, slug, area, description, "coverUrl": coverImage.asset->url, price, isFree, duration, lessons, externalUrl, isComingSoon
  }`,
  books: `*[_type == "book"] | order(_createdAt desc) {
    _id, title, author, cover, description, externalUrl, "fileUrl": file.asset->url
  }`,
  downloadables: `*[_type == "downloadable"] | order(_createdAt desc) {
    _id, title, description, icon, category, externalUrl, "fileUrl": file.asset->url
  }`,
  newsletters: `*[_type == "newsletter"] | order(publishedAt desc) {
    _id, title, edition, externalUrl, publishedAt, "fileUrl": file.asset->url
  }`,
  team: `*[_type == "teamMember"] | order(order asc) {
    _id, name, role, credentials, "photoUrl": photo.asset->url
  }`,
};
