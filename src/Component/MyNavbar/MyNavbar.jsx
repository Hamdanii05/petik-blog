import { NavLink, Link } from "react-router-dom"
import "./MyNavbar.css"
import {Container, Nav, Navbar} from "react-bootstrap"
const MyNavbar = () => {
  return (
    <div>
      <Navbar bg="success" data-bs-theme="light" className="g-4">
        <Container>
          <Navbar.Brand className="text-white">PeTIK Blog</Navbar.Brand>
          <Nav className="my-auto nav-menu ">
         
            <NavLink to={"/"} className={`nav-item mx-2 ${({isActive}) => isActive ? "active" : ""}`}>Home</NavLink>
          
            <NavLink to={"/post"} className={`nav-item mx-2 ${({isActive}) => isActive ? "active" : ""}`}>Posts</NavLink>

            <NavLink to={"/news"} className={`nav-item mx-2 ${({isActive}) => isActive ? "active" : ""}`}>News</NavLink>

            <NavLink to={"/about"} className={`nav-item mx-2 ${({isActive}) => isActive ? "active" : ""}`}>About</NavLink>
          
          </Nav>
        </Container>
      </Navbar>
</div>

  )
}

export default MyNavbar
 