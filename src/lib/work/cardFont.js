// The Work card titles are drawn on a 2D canvas, so they need a concrete
// font string. They use the site's display face (Bricolage Grotesque via
// next/font, whose hashed family list lives in --font-bricolage on <html>),
// bold and narrowed to the font's condensed width like the CSS .display style.

export const CARD_FONT_WEIGHT = 700;
export const CARD_FONT_STRETCH = 'condensed';

/** The display family list as next/font registered it. */
export function cardFontFamily() {
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-bricolage').trim();
  return family || 'sans-serif';
}

/** `font` shorthand for a canvas context at the given pixel size. */
export function cardFont(size) {
  return `${CARD_FONT_WEIGHT} ${size}px ${cardFontFamily()}`;
}

/** Spec for document.fonts.load(): the same face, width included. */
export function cardFontLoadSpec(size = 84) {
  return `${CARD_FONT_STRETCH} ${CARD_FONT_WEIGHT} ${size}px ${cardFontFamily()}`;
}
