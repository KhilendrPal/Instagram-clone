import React , { useState}from "react";
import logo from "../img/logo.svg"
import './SignUp.css'
import { Link ,useNavigate} from "react-router-dom";
import {toast } from 'react-toastify'

export default function SignUp(){
    const navigate = useNavigate()

    const [name, setName] = useState("");
    const [email, setEmail]= useState("")
    const [userName,setUserName] = useState("")
    const [password, setPassword] = useState("")

    // toast functions
    const notifyA =  (msg)=> toast.error(msg)
    const notifyB =  (msg)=> toast.success(msg)

    const emailRegex= /[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/;
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/

    const postData=()=>{

        // cheaching the email 
        if(!emailRegex.test(email)){
            notifyA("Invalid email")
            return
        }else if (!passRegex.test(password)){
            notifyA("Minimum 8 characters, at least 1 letter, 1 number and 1 special character")
            return
        }

    //  sending data to server 
    fetch("http://localhost:5000/signup",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            name:name,
            userName:userName,
            email:email,
            password:password
            
        })
    }).then(res=>res.json())
    .then(data =>{
        if(data.error){
            notifyA(data.error)
        }else{
            notifyB(data.message)
            navigate("/signin")
        }
        console.log(data)})
}
    


   
   

    return(
        <div className="signUp">
            <div className="form-container">
                <div className="form">
                    <img className="signUpLogo" src={logo} alt="" />
                <p className="logoinPara">
                    Sign up to see photos and videos <br /> from your friends

                </p>
                <div>
                    <input type="email" name="email" id="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder="Email"  />
                </div>
                <div>
                    <input type="text" name="name" id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full Name"  />
                </div>
                <div>
                    <input type="text" name="username" id="username" value={userName} onChange={(e)=>{setUserName(e.target.value)}} placeholder="Username"  />

                </div>
                <div>
                    <input type="password" name="password" id="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder="Password"  />
                </div>
                <p className="loginPara"
                style={{fontSize:"10px", margin:"3px 0px"}}>
                    By signin up , you agree to out terms, <br /> Privacy policy and cookies policy
                </p>
               <input type="submit" id="sumbit-btn" value=" Sign Up" onClick={()=>{postData()}} />

                </div>

                <div className="form2">
                    Already have an account ? 
                    <Link to="/signin">
                    <span style={{ color:"blue", cursor:"pointer"}}>Sign-In</span>

                    </Link>
                    

                </div>
                
            </div>
        </div>
    )
}