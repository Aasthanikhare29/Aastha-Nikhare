const format = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });

/** Post dates have no time, so read them as UTC or they can show a day early. */
export function formatPostDate(date) {
  const time = Date.parse(date);
  return Number.isNaN(time) ? "" : format.format(time);
}
