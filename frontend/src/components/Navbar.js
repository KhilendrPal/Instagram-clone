 import React ,{useContext} from 'react';
import logo from "../img/logo.svg"
import './Navbar.css'
import { Link } from 'react-router-dom';
import { LoginContext } from '../context/LoginContext';

export default function Navbar({login}){
    const {setModalOpen}= useContext(LoginContext)

    const loginStatus=()=>{
        const token = localStorage.getItem("jwt")
        if(login||token){
            return[
                
                <Link key="profile" to="/profile"><li>Profile</li></Link>,
                <Link key="createPost" to="/createPost"><li>Create Post</li></Link>,
                <Link key="primaryBtn" to={""}><button className='primaryBtn' onClick={()=> setModalOpen(true)}>Log Out</button></Link>
                
                
            ]
        }else{
            return[
                
                <Link key="signup" to="/signup"><li>SignUp</li></Link>,
                <Link key="signin" to="/signin"><li>SignIn</li></Link>
                

                
            ]
        }
    }
    loginStatus();

    return (
        <div className='navbar'>
            <img src={logo} alt=''/>
            <ul className="nav-menu">
                {loginStatus()}
               </ul>
        </div>

    )
}