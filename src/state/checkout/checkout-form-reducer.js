import {
  UPDATE_FORM,
  VALIDATE_FORM,
  TOUCH_FIELDS,
} from "./checkout-form-actions"

const initialState = {
  values: {
    Address: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "Address",
    },
    City: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "City",
    },
    ContactPerson: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "ContactPerson",
    },
    ContactNumber: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "ContactNumber",
    },
    Email: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "Email",
    },
    PaymentMethod: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "PaymentMethod",
    },
    TotalAmount: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "TotalAmount",
    },
    FullName: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "FullName",
    },
  },
  valid: false,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_FORM:
      console.log("UPDATE FORM", action.value)
      state.values[action.value.field] = action.value

      return { ...state }
    case VALIDATE_FORM:
      console.log("VALIDATE_FORM", action.value)
      return { ...state, valid: action.value }
    case TOUCH_FIELDS:
      console.log('TOUCH_FIELDS', action.value)
      return { ...state, ...action.value }
    default:
      return state
  }
}
