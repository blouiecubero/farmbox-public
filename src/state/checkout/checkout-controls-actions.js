import { navigate } from "gatsby"
import { saveOrder } from "../../api/orders"
import { computeTotal } from "../../utils/calculations"
import { universalVariables } from "../../utils/universal-variables"
import {
  POPULATE_BASKET,
} from "../basket/basket-actions"


export const UPDATE_CHECKOUT_PAGE = "UPDATE_CHECKOUT_PAGE"
export const INITIALIZE_CHECKOUT_PAGE = "INITIALIZE_CHECKOUT_PAGE"

export const initializePage = () => ({
  type: INITIALIZE_CHECKOUT_PAGE,
})

export const goBackOnePage = navState => {
  return dispatch => {
    let page = navState.currentPage

    let updatedPageState = { ...navState.pageState }
    updatedPageState[page]["active"] = false

    page = page - 1

    navState["pageState"] = updatedPageState
    navState["currentPage"] = page

    dispatch({
      type: UPDATE_CHECKOUT_PAGE,
      value: navState,
    })
  }
}

export const proceedByOnePage = (navState) => {
  return async (dispatch, getState) => {
    let page = navState.currentPage
    const endOfPage = Object.keys(navState.pageState).length

    if (page === endOfPage) {
      try {
        const state = getState()
        let body = state['checkoutForm'].values
        const basket = state['basket']

        const total = computeTotal(basket) + universalVariables.shippingFee
        body['Total'] = { value: total}

        await saveOrder({ body, basket })
        navigate("/success",{ state: { body, basket }})
        return dispatch({
          type: POPULATE_BASKET,
          data: [],
        })
      } catch (e) {
        console.log("error:", e)
      }
    } else {
      page = page + 1
      let updatedPageState = { ...navState.pageState }
      updatedPageState[page]["active"] = true

      navState["pageState"] = updatedPageState
      navState["currentPage"] = page

      return dispatch({
        type: UPDATE_CHECKOUT_PAGE,
        value: navState,
      })
    }
  }
}
