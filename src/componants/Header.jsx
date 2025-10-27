import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div style={style.container}>
      <nav>
       <ul>
        <li>
        <Link to={"/"}>Home</Link> <br />
        <Link to={"/about"}>About</Link> <br />
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/formvalidation"}>FormValidation</Link>
        
        </li>
       </ul>
      </nav>
    </div>
  );
}

const style ={
  container:{
    backgroundColor:"gray",
    textAlign:"center",
    textDecoration:"none"
  }
  
}



export default Header;
