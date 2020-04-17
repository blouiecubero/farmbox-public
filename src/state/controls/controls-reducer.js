import {TOGGLE_SIDEBAR} from './/controls-actions'

const initialState = {
  openSideBar: false,
}

/**
 * Reducer: Controls Reducer
 * Description: This is where the state of UI Controls being filtered. 
 * Such as toggling the sidebar, etc.
 */
export default (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_SIDEBAR:
      return { ...state, openSideBar: !state.openSideBar }
    default:
      return state
  }
}
