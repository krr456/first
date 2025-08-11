// import Login from "./Login";
import { useEffect, useState } from "react";
import Address from "./Address";
import Auth from "./Auth";
import Home from "./Home";
import Search from "./Search";
import Signup from "./SignUp";
import Update from "./Update";
import { Link } from "react-router-dom";

function Nav(){
  const [item, setI] = useState(null);
    useEffect(() => {
      setI(localStorage.getItem("user_id"));
  },[]);
    return (
      <div >
        {
      (item==null)&&
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light" >
  <a class="navbar-brand" href="#">E-commerce Website</a>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <Search />
  <div>
    <div class="collapse navbar-collapse" id="navbarNav">
    <ul className="navbar-nav ml-auto" >


      <li class="nav-item active">
        <Link className="nav-link" to="/">Home</Link>
 <span class="sr-only">(current)</span>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Courses</a>
      </li>
      <Auth />
      <Signup />
    </ul>
  </div>
  </div>
</nav>
        </div>
}
{
    (item!=null)&&
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark" >
  <a className="navbar-brand" href="#">E-commerce Website</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>
  <Search />
  <div>
    <div className="collapse navbar-collapse" id="navbarNav" >
    <ul className="navbar-nav ml" >

      <li class="nav-item">
        <Link className="nav-link" to="/">Home</Link>
 <span class="sr-only">(current)</span>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Courses</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#" onClick={()=>{
          localStorage.clear();
          window.location.reload();
        }}>Logout</a>
      </li>
      <li class="nav-item">
                <a class="nav-link" href="/Address">Address</a>
      </li>
      <Update />
            <li className="nav-item active"> <a class="nav-link" href="#"><i class="bi bi-cart-check" style={{ fontSize: '30px' }}></i></a></li>

    </ul>
  </div>
  </div>
</nav>
</div>
        
}
</div>
    )
}
export default Nav;