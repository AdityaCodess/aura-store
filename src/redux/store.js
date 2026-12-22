import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { productsReducer } from './products';
import { cartReducer } from './cart';
import { wishlistReducer } from './wishlist';
import { save } from '../utils/storage';

const root = combineReducers({
  products: productsReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
});

const store = createStore(root, applyMiddleware(thunk));

store.subscribe(() => {
  const { cart, wishlist } = store.getState();
  save('aura_cart', cart.items);
  save('aura_wishlist', wishlist.items);
});

export default store;