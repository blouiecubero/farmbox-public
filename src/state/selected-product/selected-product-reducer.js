import { CHECK_OUT, ADD_TO_ORDER_MENU } from './selected-product-actions'

/**
 * Reducer: Controls Reducer
 * Description: This is where the state of UI Controls being filtered. 
 * Such as toggling the sidebar, etc.
**/

const selectedProductReducer = (state = {}, action) => {
  switch (action.type) {
    case ADD_TO_ORDER_MENU: 
      console.log(action.data)
      return {...state}, action.data 
    default:
      return state
  }
}

export default selectedProductReducer