import { combineReducers } from 'redux';
import controlsReducer from './controls/controls-reducer'
import basketReducer from './basket/basket-reducer'
import selectedProductReducer from './selected-product/selected-product-reducer'

export default combineReducers({ 
    controls: controlsReducer,
    basket: basketReducer,
    selectedProduct: selectedProductReducer 
});