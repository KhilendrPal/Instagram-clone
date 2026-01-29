import React, { useEffect, useState } from "react";
import josh from '../img/josh.jpg'
import './Profile.css'

export default function Profile(){
    const [pic , setPic]= useState([])
    useEffect(()=>{
     fetch("http://localhost:5000/myposts",{
        headers:{
            Authorization: "Bearer " + localStorage.getItem("jwt")
        }
     })
     .then(res=>res.json())
     .then((result)=>{setPic(result) 
        console.log(pic)})
    },[])
    return(
        <div className="profile">
            {/* profile frame */}
            <div className="profile-frame">
                {/* profile -pic  */}
                <div className="profile-pic">
                    <img src={josh} alt=" "/>
                </div>
                {/* profile-data */}
                <div className="profile-data">
                    <h1>{JSON.parse(localStorage.getItem("user")).name}</h1>
                    <div className="profile-info" style={{display:"flex"}}>
                        <p>40 posts</p>
                        <p>40 followers</p>
                        <p>40 followers</p>
                    </div>
                </div>

            </div>
            <hr style={{width:"90%", opacity:"0.8", margin:"25px auto"}} />
            {/* Gallary */}
            <div className="gallery">
                {pic.map((pics)=>{
                    return <img key={pics._id} src={pics.photo} className="item"></img>
                })}
            </div>
        </div>
    )
}