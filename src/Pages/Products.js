import { useNavigate, Outlet } from "react-router-dom";


const Products = () => {
  const categories = ['신발', '모니터', '머그컵'];

  // path 처리하기 
  const path = ['', 'monitor', 'cup'];

  const navigate = useNavigate();

  //각 상품 별 클릭 시 path이동 함수 
  const handleClick=(idx) => {
    navigate(path[idx]);

  }

  return (
    <div id="products">
      {
        categories.map((item, idx) => {
          // path 에서 지정한 상품의 index번호를 idx로 handleClick에 보내줌 
          return <button key= {idx} onClick={() => {handleClick(idx)}}>{item}</button>
        })
      }

      <div className="items">
        <Outlet/>
      </div>
    </div>

  )
}

export default Products