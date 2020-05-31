export const POPULATE_PRODUCTS = "POPULATE_PRODUCTS"

export const populateProducts = data => {
  return async (dispatch) => {
    return dispatch({
      type: POPULATE_PRODUCTS,
      data,
    })
  }

  
}
