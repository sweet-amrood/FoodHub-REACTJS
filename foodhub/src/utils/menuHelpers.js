/** Flatten all items from sectioned menu */
export function getAllMenuItems(restaurant) {
  if (!restaurant) return [];
  if (restaurant.menuSections?.length) {
    return restaurant.menuSections.flatMap((s) => s.items);
  }
  return restaurant.menu || [];
}

/** Sections for menu page; falls back to single block if legacy `menu` only */
export function getMenuSections(restaurant) {
  if (!restaurant) return [];
  if (restaurant.menuSections?.length) return restaurant.menuSections;
  if (restaurant.menu?.length) {
    return [
      {
        id: "menu",
        title: "Menu",
        icon: "fa-utensils",
        items: restaurant.menu,
      },
    ];
  }
  return [];
}

export function getTotalMenuItemCount(restaurant) {
  return getAllMenuItems(restaurant).length;
}
