import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Galería de Artistas
        </NavLink>
        <div className="navbar-nav gap-2">
          <NavLink className="nav-link" to="/">
            Galería
          </NavLink>
          <NavLink className="nav-link" to="/artistas">
            Artistas
          </NavLink>
          <NavLink className="nav-link" to="/exposiciones">
            Exposiciones
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar