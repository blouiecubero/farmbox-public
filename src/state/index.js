import { combineReducers } from 'redux';
import controlsReducer from './controls/controls-reducer'

export default combineReducers({ 
    controls: controlsReducer
 });