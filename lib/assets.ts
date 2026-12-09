const BASE = "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/";

/** Full URL for an image file on Tesla's asset CDN. */
export const img = (file: string): string => BASE + file;
