import logo from './logo.svg';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Shop from './Pages/Shop1';
import Analogwatches from './Pages/Analogwatches';
import Digitalwatches from './Pages/Digitalwatches';
import Smartwatches from './Pages/Smartwatches';
import Multifunctionalwatches from './Pages/Multifunctionalwatches';
import Contact from './Pages/Contact';
import Login from './Pages/Login';
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist';
import Card from './Components/Card';
// import { HomeSmart, HomeDigital } from './constants/data';
import {AnalogProductPage, DigitalProductPage, SmartProductPage, MultiProductPage} from './constants/data'
function App() {

  return (
    <>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/shop' element={<Shop />} />
            <Route path='/analogwatches' element={<Analogwatches />} />
            <Route path='/digitalwatches' element={<Digitalwatches />} />
            <Route path='/smartwatches' element={<Smartwatches />} />
            <Route path='/multifunctionalwatches' element={<Multifunctionalwatches />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/login' element={<Login />} />

            <Route path='/wishlist' element={<Wishlist />} />

            <Route path='/cart' element={<Cart />} />


            <Route path='/shop' element={<Shop/>}>
              <Route index  element={<Card items={AnalogProductPage}/>}/>
              <Route path='analog' element={<Card items={AnalogProductPage}/>}/>
              <Route path='digital' element={<Card items={DigitalProductPage}/>}/>
              <Route path='smart' element={<Card items={SmartProductPage}/>}/>
              <Route path='multi' element={<Card items={MultiProductPage}/>}/>
            </Route>

            <Route path='*' element={<h1>Not Found</h1>} />



          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
