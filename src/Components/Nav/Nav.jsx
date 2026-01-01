import "./Nav.css"
import logo from "../../assets/images/logo.svg"
export default function Nav() {
  return (
    <nav className='CP flex justify-center items-center text-center text-3xl'>
      <a href="/" className="navLogo"><img src={logo} alt="" /></a>
      <div className="navList">
      </div>
    </nav>
  )
}
