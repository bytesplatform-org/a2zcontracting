/**
 * Reviews. Kept as an empty component on purpose: the site shows no reviews,
 * ratings or testimonials until the client supplies real ones.
 * TODO(client): real customer reviews, with permission to publish them.
 */
type Review = { quote: string; name: string; source: string };

const reviews: Review[] = [];

export default function TestimonialsSection() {
  if (!reviews.length) return null;
  return null;
}
