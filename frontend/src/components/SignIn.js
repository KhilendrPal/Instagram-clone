import React, { useState, useContext } from "react";
import "./signIn.css"
import logo from "../img/logo.svg"
import { Link , useNavigate} from "react-router-dom";
import {toast } from 'react-toastify'
import { LoginContext } from "../context/LoginContext";



export default function SignIn(){
    const {setUserLogin} = useContext(LoginContext)
    const navigate = useNavigate();
    const[email,setEmail]= useState("")
    const[password, setPassword] = useState("")


        const notifyA =  (msg)=> toast.error(msg)
        const notifyB =  (msg)=> toast.success(msg)
    
        const emailRegex= /[a-z0-9._%+!$&*=^|~#%'`?{}/-]+@([a-z0-9-]+\.){1,}([a-z]{2,16})/;
        
    const postData=()=>{

        // cheaching the email 
        if(!emailRegex.test(email)){
            notifyA("Invalid email")
            return
        }

    //  sending data to server 
    fetch("http://localhost:5000/signin",{
        method:"POST",
        headers:{
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("jwt")
        },
        body:JSON.stringify({
            
            email:email,
            password:password
            
        })
    }).then(res=>res.json())
    .then(data =>{
        if(data.error){
            notifyA(data.error)
        }else{
            notifyB("Signed In Successfully")
            console.log(data)
            console.log("SIGNIN RESPONSE ===>", data)
            localStorage.setItem("jwt", data.token)
            localStorage.setItem("user", JSON.stringify(data.user))
            setUserLogin(true)
            navigate("/")
        }
        console.log(data)})
}
    

    return(
        <div className="signIn">
            <div>
                <div className="loginForm">
                     <img className="signUpLogo" src={logo} alt="" />
                     <div>
                         <input type="email" name="email" id="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder="Email"  />
                     </div>
                     <div>
                        <input type="password" name="password" id="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder="Password"  />
                     </div>
                     <input type="submit" id="login-btn" onClick={()=>{postData()}} value="Sign In"/>
                </div>
                <div className="loginForm2">
                    Don't have an account ? 
                    <Link to="/SignUp">
                    <span style={{color:"blue", cursor:"pointer"}}>Sign UP</span>
                    </Link>

                </div>
            </div>
        </div>
    )
}