import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./login.module.css"
const Login = ({ setIsLoggedin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email == "kabalamark@gmail.com" && password == "1234" && userName == "Mark") {
      setIsLoggedin(true);
      alert("Login successful!");
      navigate("/profile");
    } else {
      alert("Invalid email or password!");
    }
  };

  return(
    <main>
        <form onSubmit={handleLogin}
              className={styles.Login} >
            
            <label htmlFor="myusername">Username</label>
            <input 
                type="userName"
                placeholder="Username" 
                id="myusername"
                value={userName}
                onChange={(e) => setUserName(e.target.value)} 
                required
                className={styles.space}
            />
            <br/>
            <label htmlFor="email">Email</label>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.login}
                required
                id="email"
            />
            
            <br/>
            <label htmlFor="mypassword">Password</label>
            <input 
                type="password"
                placeholder="Password"
                id="mypassword"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                className={styles.space}/>
                
                <br/>
            
            <div class={styles.options}>
                
                 <label id="Remember"className={styles.opt}>
                    <input type="checkbox"
                    id="check" />
                    Remember me
                 </label>
                 <br/> 
                 <a href="#" className={styles.forget}>  Forgot password?
                 </a>
            </div>
            <br/>
            <button type="submit"
                    id="mysubmit">
                        Login
            </button>
            <br/>
            <p className="register-text">
                  Don't have an account?
               <Link to={'./signIn'}> Sign In</Link>
            </p>
        </form>
    </main>
  )
}  

export default Login