import './App.css';
import { Route , Routes , Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import About from './components/About';
import ProductPage from './components/ProductPage';
import { useEffect, useState } from 'react';
import Cart from './components/Cart';

  function App() {
  const [cart , setCart] = useState([])

  const savePhones =  JSON.parse(localStorage.getItem("cart")) || []
  

  const addToCart = (phone) =>{
      setCart([...cart , phone])
      console.log(cart);
  }

  useEffect(() =>{
    if (cart.length > 0) {
      localStorage.setItem("cart" , JSON.stringify(cart))
    }
  }, [cart])
  return (
    <div className="App">
      <header>
        <div className='logo'></div>
        <div className='navigation'>
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link>Contacts</Link>
          <Link to='/cart'>Cart</Link>
        </div>
        <div className='btns_header'></div>
      </header>
      
      <main>
        <Routes>
          <Route path='/' element={<ProductList addToCart={addToCart}/> }/>
          <Route path='/about' element={<About/>}/>
          <Route path='/product/:id' element={<ProductPage/>}/>
          <Route path='/cart' element={<Cart cart={savePhones}/>}/>

        </Routes>
      </main>
    </div>
  );
}

export default App;
