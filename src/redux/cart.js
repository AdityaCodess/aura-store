import { load } from '../utils/storage';

const init = { items: load('aura_cart', []) };

export function cartReducer(state = init, action) {
  switch (action.type) {
    case 'ADD_CART': {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, qty: i.qty + action.payload.qty } : i
          ),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    }
    case 'REMOVE_CART':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case 'SET_QTY':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id ? { ...i, qty: Math.max(1, action.payload.qty) } : i
        ),
      };
    default:
      return state;
  }
}

export const addCart = (product, qty = 1) => ({ type: 'ADD_CART', payload: { ...product, qty } });
export const removeCart = (id) => ({ type: 'REMOVE_CART', payload: id });
export const setQty = (id, qty) => ({ type: 'SET_QTY', payload: { id, qty } });