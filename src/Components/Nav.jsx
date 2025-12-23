import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <nav className="nav">
      <h2 className="logo">MyWebsite</h2>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  )
}

export default Nav