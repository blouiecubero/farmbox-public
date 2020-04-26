/**
 * Action: Manipulate Selected Item
 * Description: This action is responsible for updating the type and number of orders of an item
 */
export const CHECK_OUT = 'CHECK_OUT';
export const ADD_TO_ORDER_MENU = 'ADD_TO_ORDER_MENU';

export const checkOut = () => ({
  type: CHECK_OUT
});

export const addToOrderMenu = (data) => ({
  type: ADD_TO_ORDER_MENU,
  data
});