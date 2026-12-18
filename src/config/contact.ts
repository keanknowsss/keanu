// Single source of truth for the contact details shown across the site.
export const EMAIL = "solomonkeanudwight@gmail.com";
export const PHONE = "0927 141 8624";
// The address split at "@", so it can line-break there on narrow screens.
export const [EMAIL_USER, EMAIL_DOMAIN] = EMAIL.split("@");
export const EMAIL_HREF =`mailto:${EMAIL}?subject=${encodeURIComponent("Opportunity for Keanu")}`;
