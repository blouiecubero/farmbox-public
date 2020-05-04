import {
  UPDATE_CHECKOUT_PAGE,
  INITIALIZE_CHECKOUT_PAGE,
} from "./checkout-controls-actions"
import { initialPageState } from "./initial-state"

const initialState = JSON.parse(JSON.stringify(initialPageState))

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_CHECKOUT_PAGE:
      return { ...state, ...action.value }
      break
    case INITIALIZE_CHECKOUT_PAGE:
      const resetState = JSON.parse(JSON.stringify(initialPageState))
      return resetState
      break
    default:
      return state
  }
}
