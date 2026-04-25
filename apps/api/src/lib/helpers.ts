export const toSlug = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

export const copyHeaders = (source: Headers, target: Headers) => {
  source.forEach((value, key) => {
    target.append(key, value);
  });
};
