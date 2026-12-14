/** The page being viewed, without its language, such as `/search?area=silom`. */
export function currentPage(): string {
  const { pathname, search } = window.location;
  return `/${pathname.split("/").slice(2).join("/")}${search}`;
}
