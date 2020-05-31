import React from 'react';
import { Provider } from 'react-redux';
import { persistStore, persistReducer } from 'redux-persist'
import { PersistGate } from 'redux-persist/integration/react'
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from '.';
import storage from 'redux-persist/lib/storage'


let devtools = typeof window !== 'undefined' ? window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__() : ''

const persistConfig = {
  key: 'form',
  storage,
  whitelist: ['basket'] // only basket will be persisted
};

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = createStore(
  persistedReducer, 
  devtools,
  applyMiddleware(thunk)
);


export default ({ element }) => (
  <Provider store={store} >
    <PersistGate persistor={persistStore(store)}>
      {element}
    </PersistGate>
  </Provider>
);