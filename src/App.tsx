import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Menu } from './pages/Menu';
import { Cart } from './pages/Cart';
import { Kitchen } from './pages/Kitchen';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/carrinho" element={<Cart />} />
        <Route path="/cozinha" element={<Kitchen />} />
      </Routes>
    </BrowserRouter>
  );
}
