import { load } from '../utils/storage';

const init = { items: load('aura_wishlist', []) };

export function wishlistReducer(state = init, action) {
  switch (action.type) {
    case 'TOGGLE_WISH': {
      const exists = state.items.some((i) => i.id === action.payload.id);
      return {
        ...state,
        items: exists
          ? state.items.filter((i) => i.id !== action.payload.id)
          : [...state.items, action.payload],
      };
    }
    case 'REMOVE_WISH':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    default:
      return state;
  }
}

export const toggleWish = (product) => ({ type: 'TOGGLE_WISH', payload: product });
export const removeWish = (id) => ({ type: 'REMOVE_WISH', payload: id });