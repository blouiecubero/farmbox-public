import React from 'react';
import { Provider } from 'react-redux';
import { createStore as reduxCreateStore } from 'redux';
import rootReducer from '.';

let devtools = typeof window !== 'undefined' ? window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__() : ''

const createStore = () => reduxCreateStore(
  rootReducer, 
  devtools
);

export default ({ element }) => (
  <Provider store={createStore()}>{element}</Provider>
);