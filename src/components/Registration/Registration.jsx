import "./Registration.css";
import { use, useState } from "react";

export default function register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  function validateEmail(email) {
    return pattern.test(email);
  }
  function submit(e) {
    e.preventDefault();

    if (email.length > 7) {
      const pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
      if (!pattern.test(email)) {
        setError("Invalid");
        return;
      }
    }
      const pattern =/(?=.*[0-9])(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z!@#$%^&*]{6,}/g;
      if (!pattern.test(password)) {
        setError("The password does not meet security requirements");
        return;
      }
    if (password !== confirm) {
      setError("The passwords do not match");
      return;
    }

    setError("");
    alert("Registration successful");
  }

  return (
    <section className="registration">
      <form onSubmit={submit}>
        <h3>Registration</h3>
        {error && <p className="error">{error}</p>}
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></input>
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></input>
        <label htmlFor="passwords">Confirm password</label>
        <input
          type="password"
          id="passwords"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        ></input>
        <button type="submit">Subscribe</button>
      </form>
    </section>
  );
}
