import { Routes, Route } from 'react-router-dom';
import Header from './Components/Header/Header';
import Home from './Components/Main/Home/Home';
import About from './Components/Main/About/About';
import Catalog from './Components/Main/Catalog/Catalog';
import Users from './Components/Main/Users/Users';
import Error from './Components/Main/Erorr/Error';
import Footer from './Components/Footer/Footer';
import './App.css'

import { dataVideo } from './Data/DataSlider/Slider';
import { dataFilm } from './Data/Data';
import { Datausers } from './Data/datausers/Users';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home dataVideo={dataVideo} dataFilm={dataFilm} />} />
        <Route path='/about' element={<About />} />
        <Route path='/users' element={<Users Datausers={Datausers} />} />
        <Route path='/catalog' element={<Catalog />} />
        <Route path='*' element={<Error />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;