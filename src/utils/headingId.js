/** The anchor for a post heading. The post and its contents list must agree on it. */
export const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
