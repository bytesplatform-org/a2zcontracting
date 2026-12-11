/** Shared form validation, used by the browser (inline errors) and by submitEstimate (server). */
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** 10-digit US numbers with optional +1 and formatting. */
export const phonePattern = /^(?:\+1\s?)?(?:\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4})$/;
