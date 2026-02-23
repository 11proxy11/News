import './Login.css'
import { use, useState } from 'react'

export default function register(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  function submit(e){
    e.preventDefault();

    if(!email.includes("@")){
      setError("Please enter a valid email");
      return ;
    }
    if(password.length < 6){
      setError("Password must be at least 6 characters long");
      return;
    }

  setError("")
  alert("Registration successful")
  }

  

  return(
    <section className="registration">
      <form onSubmit={submit}>
        
        <h3>Registration</h3>
        {error && <p className='error'>{error}</p>}
        <label htmlFor="email">Email</label>
        <input type="text" id="email" value={email} onChange={(e) => setEmail(e.target.value)}></input>
        <label htmlFor="password">Password</label>
        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}></input>
        <button type="submit">Subscribe</button>
      </form>
    </section>
  )
}