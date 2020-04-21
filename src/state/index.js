import { combineReducers } from 'redux';
import controlsReducer from './controls/controls-reducer'
import basketReducer from './basket/basket-reducer'

export default combineReducers({ 
    controls: controlsReducer,
    basket: basketReducer
 });