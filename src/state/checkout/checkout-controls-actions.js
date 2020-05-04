import { navigate } from "gatsby"
import { saveOrder } from "../../api/orders"
import { bodyMocked } from "./initial-state"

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

export const proceedByOnePage = (navState, body = { ...bodyMocked }) => {
  return async dispatch => {
    let page = navState.currentPage
    const endOfPage = Object.keys(navState.pageState).length

    if (page === endOfPage) {
      try {
        await saveOrder({ body })
        navigate("/success")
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
