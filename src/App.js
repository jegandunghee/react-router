import './Style/app.css';
import NavBar from "./Components/NavBar"
import Home from "./Pages/Home"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './Pages/About';
import Products from './Pages/Products';
import Shoes from './Pages/Shoes';
import Moniter from './Pages/Moniter';
import Cup from './Pages/Cup';
import DetailShoes from './Pages/DetailShoes';


const App = () => {
  return (
    <BrowserRouter>
      {/* 메뉴 바 */}
      <NavBar/>

      <main>
        {/* 여러개의 라우터를 감쌀때는 routes태그로 감싸기  */}
        <Routes>
          {/* Home 페이지 */}
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          {/* product에서 닫는 태그 추가  */}
          <Route path="/products" element={<Products/>}>
            {/* route 안에서 path에 / 안쓰고 경로 지정하기  */}
            {/* index : 무적권 처음 보여질 페이지라는 것을 지정 */}
            <Route index element={<Shoes/>}/>
            <Route path=':id' element={<DetailShoes/>}/>
            <Route path='monitor' element={<Moniter/>}/>
            <Route path='cup' element={<Cup/>}/>
          </Route>
        </Routes>
      </main>

      {/* footer */}
      <footer/>
    </BrowserRouter>
  )
}

export default App