import React,{useEffect, useState} from "react";
import josh from '../img/josh.jpg'
import './Createpost.css'
import {toast } from 'react-toastify'
import { useNavigate } from "react-router-dom";


export default function Createpost(){
    const [body, setBody]=useState("");
    const[image, setImage] = useState("");
    const [url, setUrl]= useState("")
    const navigate = useNavigate()

    // toast function 
    const notifyA =  (msg)=> toast.error(msg)
    const notifyB =  (msg)=> toast.success(msg)

    useEffect(()=>{
        // saving post to mongo
        if(url){

        
        fetch("http://localhost:5000/createPost",{
            method:"post",
            headers:{
                "content-Type":"application/json",
                "Authorization": "Bearer " +localStorage.getItem("jwt")
            },
            body:JSON.stringify({
                body,
                pic:url,
            })
        }).then(res=>res.json())
        .then(data=>{
            if(data.error){
                notifyA(data.error)
            }else{
                notifyB("Posted")
                navigate("/")
            }
        })
        .catch(err=> console.log(err))
    }

    },[url])
// posting image to cloudinary
    const postDetails=()=>{
        console.log(body,  image)
        const data = new FormData()
        data.append("file",image)
        data.append("upload_preset","insta-clone")
        data.append("cloud_name","ds4dxyexg")
        fetch("https://api.cloudinary.com/v1_1/ds4dxyexg/image/upload",{
            method:"post",
            body:data
        }).then(res=>res.json())
        .then(data=> setUrl(data.url))
        .catch(err => console.log(err))

        


    }
    const loadfile =(event)=>{
        var output = document.getElementById('output');
        output.src = URL.createObjectURL(event.target.files[0]);
        output.onload =function(){
            URL.revokeObjectURL(output.src) //free memory
        };
    }
    return(
        <div className="createPost">
            {/* hearder */}
            <div className="post-header">
                <h4 style={{margin:"3px auto"}} >Create New Post</h4>
                <button id="post-btn" onClick={()=>{postDetails()}}>Shere</button>

            </div>
            {/* image preview */}
            <div className="main-div">
                <img id="output"/>
                <input type="file" accept="imge/*" onChange={(event)=>{loadfile(event)
                    setImage(event.target.files[0])
                }}/>
            </div>
            {/* detail */}
            <div className="details" >
                <div className="card-header">
                    <div className="card-pic">
                        <img src={josh} alt=""/>
                    </div>
                    <h5>Ramesh</h5>
                </div>
                <textarea value={body} onChange={(e)=>{
                    setBody(e.target.value)
                }} type="text" placeholder="write a caption...."></textarea>
                 </div>
        </div>
    )
};