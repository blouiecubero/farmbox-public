/**
 * Action: Toggle Sidebar
 * Description: This action is responsible for opening/closing the sidebar
 */
export const TOGGLE_MENU = 'TOGGLE_MENU';
export const TOGGLE_BASKET = 'TOGGLE_BASKET';

export const toggleMenu = () => ({
  type: TOGGLE_MENU
});

export const toggleBasket = () => ({
  type: TOGGLE_BASKET
});