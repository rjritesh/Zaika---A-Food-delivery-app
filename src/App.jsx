import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import HomePage from './components/HomePage';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import HelpPage from './components/HelpPage';
import ErrorPage from './components/ErrorPage';
import { lazy, Suspense } from 'react';
import CartPage from './components/CartPage';

const App = () => {
  const RestaurantMenu = lazy(() => import("../src/components/RestaurantMenu"))
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/restaurants/:resId" element={<Suspense fallback={<h1>Loading..</h1>}><RestaurantMenu></RestaurantMenu></Suspense>} />
        {/* <Route path='/restaurants/:resId' element={<RestaurantMenu></RestaurantMenu>} /> */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
