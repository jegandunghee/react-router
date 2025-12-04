import { useParams } from "react-router-dom"
import data from '../Data/data.json';


const DetailShoes = () => {

  let {id} = useParams();

  //조건부 새로 배열 만들기 : filter 
  const product = data.filter((item) => {
    return item["id"] === Number(id);
  });

  return (
    <div className="detail">
      <p>DetailShoes page</p>
      <p>전달받은 아이디 : {id}</p>
      {/* filter() :  */}
      <p>선택된 제품 : {product[0]["proName"]}</p>
      <p>선택된 제품 설명 : {product[0]["desc"]}</p>
      <p>선택된 제품 가격 : {product[0]["price"]}</p>
    </div>
  )
}

export default DetailShoes