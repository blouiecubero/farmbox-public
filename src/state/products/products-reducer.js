import { POPULATE_PRODUCTS } from './products-actions'


const productsReducer = (state = {}, action) => {
  switch (action.type) {
    case POPULATE_PRODUCTS: 
      return {...state, products: action.data}
    default:
      return state
  }
}

export default productsReducer