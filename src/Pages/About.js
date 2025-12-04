import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"

const About = () => {

  //useNavigate() : router에 들어가있는 path를 관리해주는 hook, 주소창 관리
  const navigator = useNavigate();

  const handleClik= () => {
    //home으로 이동하는 동작 작성
    navigator("/");
  }

  //about 페이지로 이동 후 5초 뒤에 다시 home으로 이동 
  useEffect(() => {
    //5초 뒤에 실행 
    const timer = setTimeout(() => {
      navigator("/");
    },5000);
    return () => {
      clearTimeout(timer);
    }
  })
  return (
    <div id="about">
      <h2>소개</h2>
      <p>소개 페이지 입니다.</p>
      {/* <button><Link to = '/'>HOME으로 이동</Link></button> */}
      <button onClick={handleClik}>홈으로 이동</button>
    </div>
  )
}

export default About

