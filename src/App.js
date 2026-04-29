import {BrowserRouter,Routes,Route} from "react-router-dom";
import Header from './Components/Header';
import Coins from './Components/Coins';
import Blog from './Components/Blog';
import Home from './Components/Home';
import Forms from './Components/Forms';
import Login from './Components/Login';
import './App.css';

function App() {

  return (
   <div>
    <BrowserRouter>
      <Header />
        <Routes>
          <Route path='/' element={<Home/>}>Forms</Route>
          <Route path='/coins' element={<Coins/>}>Coins</Route>
          <Route path='/blog' element={<Blog/>}>Blogs</Route>
          <Route path='/form' element={<Forms/>}>Form</Route>
          <Route path='/login' element={<Login/>}>Form</Route>
        </Routes>
    </BrowserRouter>
  </div>
  )
}



export default App;
