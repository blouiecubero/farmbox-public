/**
 * Action: Basket
 * Description: This action is responsible for add, delete and populate operations for basket data;
 */
export const POPULATE_BASKET = 'POPULATE_BASKET';
export const ADD_ITEM_TO_BASKET = 'ADD_ITEM_TO_BASKET';
export const DELETE_ITEM_TO_BASKET = 'DELETE_ITEM_TO_BASKET';

export const populateBasket = (data) => ({
  type: POPULATE_BASKET,
  data
});

export const addItemToBasket = (data) => ({
  type: ADD_ITEM_TO_BASKET,
  data
});

export const deleteItemToBasket = (data) => ({
  type: DELETE_ITEM_TO_BASKET,
  data
});