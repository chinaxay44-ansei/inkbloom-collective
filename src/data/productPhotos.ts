export const PRODUCT_CATEGORIES = [
  { name: "ADVENT CALENDARS", slug: "advent-calendars", count: 4 },
  { name: "board book", slug: "board-book", count: 11 },
  { name: "box set", slug: "box-set", count: 9 },
  { name: "components", slug: "components", count: 14 },
  { name: "CUSTOM PACKAGING", slug: "custom-packaging", count: 2 },
  { name: "Hardcover book", slug: "hardcover-book", count: 11 },
  { name: "LUXURY SLIPCASES", slug: "luxury-slipcases", count: 7 },
  { name: "Picture book", slug: "picture-book", count: 6 },
  { name: "PUZZLE & GAME SETS", slug: "puzzle-game-sets", count: 7 },
] as const;

export const PRODUCT_PHOTOS = PRODUCT_CATEGORIES.flatMap(({ name, slug, count }) =>
  Array.from({ length: count }, (_, index) => ({
    id: `${slug}-${String(index + 1).padStart(2, "0")}`,
    category: name,
    image: `/catalog-2026-11/${slug}-${String(index + 1).padStart(2, "0")}.webp`,
  })),
)
  .map((photo, index) => ({ ...photo, number: index + 1 }))
  .filter((photo) => ![3, 20, 21, 22, 54].includes(photo.number))
  .sort((a, b) => {
    const position = (number: number) =>
      number === 50 ? 41.5 : number === 57 ? 53.5 : number === 64 ? 62.5 : number;
    return position(a.number) - position(b.number);
  });
