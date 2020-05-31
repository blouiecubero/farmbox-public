/**
 * Action: Basket
 * Description: This action is responsible for add, delete and populate operations for basket data;
 */
export const POPULATE_BASKET = "POPULATE_BASKET"
export const ADD_ITEM_TO_BASKET = "ADD_ITEM_TO_BASKET"
export const DELETE_ITEM_TO_BASKET = "DELETE_ITEM_TO_BASKET"
export const UPDATE_ITEM_TO_BASKET = "UPDATE_ITEM_TO_BASKET"

export const populateBasket = data => ({
  type: POPULATE_BASKET,
  data,
})

export const addItemToBasket = data => {
  return async (dispatch, getState) => {
    let currentState = getState()["basket"]

    const duplicateCheck = currentState.basket.findIndex(
      i => i.item.SKU_ID === data.item.SKU_ID
    )
    if (duplicateCheck >= 0) {
      currentState['basket'][duplicateCheck]["count"] += data["count"] 
    } else {
      currentState["basket"].push(data)
    }

    dispatch({
      type: ADD_ITEM_TO_BASKET,
      data: currentState["basket"],
    })
  }
}

export const deleteItemToBasket = data => {
  return async (dispatch, getState) => {
    let currentState = getState()["basket"]
    const indexOfItemToBeDeleted = currentState.basket.findIndex(
      i => i.item.SKU_ID === data.SKU_ID
    )

    currentState["basket"].splice(indexOfItemToBeDeleted, 1)

    dispatch({
      type: DELETE_ITEM_TO_BASKET,
      data: currentState["basket"],
    })
  }
}

export const updateItemToBasket = data => {
  return async (dispatch, getState) => {
    let currentState = getState()["basket"]
    const indexOfItemToBeDeleted = currentState.basket.findIndex(
      i => i.item.SKU_ID === data.item.SKU_ID
    )
    currentState["basket"][indexOfItemToBeDeleted] = data

    dispatch({
      type: UPDATE_ITEM_TO_BASKET,
      data: currentState["basket"],
    })
  }
}
