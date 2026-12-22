// src/redux/products.js
import { getProducts, getCategories, getByCategory, getProduct } from '../utils/api';

const init = {
  items: [],
  categories: [],
  current: null,
  search: '',
  loading: false,
  error: null,
};

export function productsReducer(state = init, action) {
  switch (action.type) {
    case 'PRODUCTS_LOADING':
      return { ...state, loading: true, error: null };
    case 'PRODUCTS_OK':
      return { ...state, loading: false, items: action.payload };
    case 'CATEGORIES_OK':
      return { ...state, categories: action.payload };
    case 'PRODUCT_OK':
      return { ...state, loading: false, current: action.payload };
    case 'PRODUCTS_ERR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    default:
      return state;
  }
}

export const fetchProducts = (cat = 'all') => async (dispatch) => {
  dispatch({ type: 'PRODUCTS_LOADING' });
  try {
    const data = cat === 'all' ? await getProducts() : await getByCategory(cat);
    dispatch({ type: 'PRODUCTS_OK', payload: data });
  } catch (err) {
    dispatch({ type: 'PRODUCTS_ERR', payload: err.message });
  }
};

export const fetchCategories = () => async (dispatch) => {
  try {
    const data = await getCategories();
    dispatch({ type: 'CATEGORIES_OK', payload: data });
  } catch {
    // Silent fallback
  }
};

export const fetchProduct = (id) => async (dispatch) => {
  dispatch({ type: 'PRODUCTS_LOADING' });
  try {
    const data = await getProduct(id);
    dispatch({ type: 'PRODUCT_OK', payload: data });
  } catch (err) {
    dispatch({ type: 'PRODUCTS_ERR', payload: err.message });
  }
};

export const setSearch = (text) => ({ type: 'SET_SEARCH', payload: text });