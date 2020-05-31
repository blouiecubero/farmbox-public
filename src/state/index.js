import { combineReducers } from 'redux';
import controlsReducer from './controls/controls-reducer'
import basketReducer from './basket/basket-reducer'
import selectedProductReducer from './selected-product/selected-product-reducer'
import checkoutFormReducer from './checkout/checkout-form-reducer'
import checkoutControlsReducer from './checkout/checkout-controls-reducer'
import productsReducer from './products/products-reducer'

export default combineReducers({ 
    controls: controlsReducer,
    basket: basketReducer,
    selectedProduct: selectedProductReducer ,
    checkoutForm: checkoutFormReducer,
    checkoutControls: checkoutControlsReducer,
    products: productsReducer
});