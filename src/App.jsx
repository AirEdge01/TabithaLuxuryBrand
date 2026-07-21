import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './assets/pages/ShopContext';

import Home from './assets/pages/Home';
import ShopPage from './assets/pages/ShopPage';
import NewInPage from './assets/pages/NewInPage';
import CollectionsPage from './assets/pages/CollectionsPage';
import AboutPage from './assets/pages/AboutPage';
import ContactPage from './assets/pages/ContactPage';

import GraphicTeesPage from './assets/pages/GraphicTeesPage';
import RoundNeckPage from './assets/pages/RoundNeckPage';
import CollarNeckPage from './assets/pages/CollarNeckPage';
import JoggersPage from './assets/pages/JoggersPage';
import ShortJeansPage from './assets/pages/ShortJeansPage';
import VintageShirtsPage from './assets/pages/VintageShirtsPage';
import SlidesPage from './assets/pages/SlidesPage';
import SlippersPage from './assets/pages/SlippersPage';
import Baggy from './assets/pages/Baggy';
import Jersey from './assets/pages/Jersey';

import AdminPage from './assets/pages/AdminPage';
import CartBag from './assets/pages/CartBag';

function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="new" element={<NewInPage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />


          <Route path="category/graphic-tees" element={<GraphicTeesPage />} />
          <Route path="category/round-neck" element={<RoundNeckPage />} />
          <Route path="category/collar-neck" element={<CollarNeckPage />} />
          <Route path="category/joggers" element={<JoggersPage />} />
          <Route path="category/short-jeans" element={<ShortJeansPage />} />
          <Route path="category/vintage-shirts" element={<VintageShirtsPage />} />
          <Route path="category/slides" element={<SlidesPage />} />
          <Route path="category/slippers" element={<SlippersPage />} />
          <Route path="/baggy" element={<Baggy />} />
          <Route path="/jersey" element={<Jersey/>}/>

          <Route path="admin" element={<AdminPage />} />
        </Routes>

        <CartBag />
      </BrowserRouter>
    </ShopProvider>
  );
}

export default App;