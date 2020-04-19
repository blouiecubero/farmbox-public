import {TOGGLE_MENU, TOGGLE_BASKET} from './/controls-actions'

const initialState = {
  openMenu: false,
  openBasket: false,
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
    default:
      return state
  }
}
