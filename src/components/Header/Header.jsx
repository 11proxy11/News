import { useState, useEffect} from "react";
import "./Header.css";
import logo from "./logo.png";
import Button from "../Button/Button";
import { Link } from "react-router-dom";

export default function Header({active, onChange}) {
  const [now, setNow] = useState(new Date());
  const [scroll, setScroll] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer); 
  }, []);


  useEffect(() =>{
    const handleScroll = () =>{
      setScroll(window.scrollY > 110)
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header>
      <div className="reg">
        <div className="second">
          {scroll &&(
            <>
            <div className="mini_header">
              <Link to='/'>
              <img src={logo} alt="logo"></img>
              </Link>
              <h3>True information about all</h3>
              </div>
              <div className="butt">
                <Link className="register" to="/registration">Subscribe</Link>
                <Link className="login" to="/login">Login</Link>
              </div>
            </>
          )}
        </div>
      <Link className="register" to="/registration">Subscribe</Link>
      <Link className="login" to="/login">Login</Link>
      </div>
      <Link to='/'>
      <img src={logo} alt="Logo" />
      </Link>
      <h3>True information about all</h3>
      <span>Time now: {now.toLocaleTimeString()}</span>
    </header>
  );
}
