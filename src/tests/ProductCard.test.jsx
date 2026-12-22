// src/tests/ProductCard.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import store from '../redux/store';
import ProductCard from '../components/ProductCard';

const product = {
  id: 1,
  title: 'Minimal Leather Tote',
  category: 'bags',
  price: 80,
  image: 'https://via.placeholder.com/150',
  rating: { rate: 4.5, count: 12 },
};

test('updates button to Go to Cart on click', () => {
  render(
    <Provider store={store}>
      <BrowserRouter>
        <ProductCard product={product} />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByText('Minimal Leather Tote')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));
  expect(screen.getByRole('button', { name: /go to cart/i })).toBeInTheDocument();
});