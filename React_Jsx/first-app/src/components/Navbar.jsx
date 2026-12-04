import React from 'react';
import "./Navbar.css"

const Navbar = (props) => {
  return (
    <div>
          <nav>
              <ul>
                  <li>About</li>
                  <li>Contact</li>
                  <li>Projects</li>
                  <li>{props.title}</li>
                  <li>{props.description}</li>
              </ul>
      </nav>
    </div>
  )
}

export default Navbar;
