import {
  UPDATE_FORM,
  VALIDATE_FORM,
  TOUCH_FIELDS,
} from "./checkout-form-actions"
import { initialFormState } from "./initial-state"

const initialState = initialFormState

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_FORM:
      state.values[action.value.field] = action.value
      return { ...state }
    case VALIDATE_FORM:
      return { ...state, valid: action.value }
    case TOUCH_FIELDS:
      return { ...state, ...action.value }
    default:
      return state
  }
}
