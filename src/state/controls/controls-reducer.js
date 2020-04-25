import { TOGGLE_MENU, TOGGLE_BASKET, TOGGLE_ORDER_TRACKER } from './controls-actions'

const initialState = {
  openMenu: false,
  openBasket: false,
  openOrderTracker: false
}

/**
 * Reducer: Controls Reducer
 * Description: This is where the state of UI Controls being filtered. 
 * Such as toggling the sidebar, etc.
 */
export default (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_MENU:
      return { ...state, openMenu: !state.openMenu }
    case TOGGLE_BASKET:
      return { ...state, openBasket: !state.openBasket }
    case TOGGLE_ORDER_TRACKER:
      return { ...state, openOrderTracker: !state.openOrderTracker }
    default:
      return state
  }
}
