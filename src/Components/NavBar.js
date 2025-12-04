import { Link } from "react-router-dom"


const NavBar = () => {
  return (
    <nav id="nav">
      <Link to='/' >HOME</Link>
      <Link to='/about'>About</Link>
      <Link to='/products'>Products</Link>
    </nav>
  )
}

export default NavBar