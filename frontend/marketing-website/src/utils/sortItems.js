/**
 * Shared sort helper for catalogue pages.
 */
export function sortItems(items, sortBy, getters = {}) {
  const list = [...items];
  const getPrice = getters.price || ((item) => item.price ?? item.priceFrom ?? 0);
  const getName = getters.name || ((item) => item.name || '');
  const getDuration = getters.duration || ((item) => item.duration ?? 0);

  switch (sortBy) {
    case 'price-asc':
      return list.sort((a, b) => getPrice(a) - getPrice(b));
    case 'price-desc':
      return list.sort((a, b) => getPrice(b) - getPrice(a));
    case 'name-asc':
      return list.sort((a, b) => getName(a).localeCompare(getName(b)));
    case 'duration-asc':
      return list.sort((a, b) => getDuration(a) - getDuration(b));
    case 'duration-desc':
      return list.sort((a, b) => getDuration(b) - getDuration(a));
    default:
      return list;
  }
}
