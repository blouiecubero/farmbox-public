import {
  POPULATE_BASKET,
  ADD_ITEM_TO_BASKET,
  DELETE_ITEM_TO_BASKET,
  UPDATE_ITEM_TO_BASKET
} from "./basket-actions"

const initialState = {
  basket: [],
}

/**
 * Reducer: Basket Reducer
 * Description: This is where basket data filtering process is written.
 * Such as populating data, adding/delete item to basket
 */
export default (state = initialState, action) => {
  switch (action.type) {
    case POPULATE_BASKET:
      return { ...state, basket: action.data }
    case ADD_ITEM_TO_BASKET:
      // Adding item to basket:
      return { ...state, basket: action.data }
    case UPDATE_ITEM_TO_BASKET:
      // Updating item to basket:
      return { ...state, basket: action.data }
    case DELETE_ITEM_TO_BASKET:
      // Delete item to basket:
      return { ...state, basket: action.data }
    default:
      return state
  }
}
