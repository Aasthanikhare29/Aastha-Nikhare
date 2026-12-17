// The first option in each list is the default.
export const heroOptions = {
  color: ["ink", "lavender", "gold", "mint"],
  weight: [600, 800, 300],
  align: ["left", "center", "right"],
  animate: [true, false],
};

export const defaultHeroStyle = Object.fromEntries(
  Object.entries(heroOptions).map(([key, options]) => [key, options[0]]),
);
