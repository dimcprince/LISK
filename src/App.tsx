import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { AppProvider } from './store/AppContext';
import Catalogue from './pages/Catalogue';
import Checkout from './pages/Checkout';
import Customizer from './pages/Customizer';
import Measurements from './pages/Measurements';
import Orders from './pages/Orders';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Catalogue />} />
            <Route path="customize/:id" element={<Customizer />} />
            <Route path="measurements" element={<Measurements />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
