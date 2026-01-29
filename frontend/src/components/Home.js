import React, { useEffect, useState } from "react";
import './Home.css'
import josh from'../img/josh.jpg'

import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate()
    const [data, setData] = useState([])
    const [comment, setComment] = useState("")
    const [show , setShow]= useState(false)
    const [item, setItem]= useState([])

    useEffect(()=>{
        const token = localStorage.getItem("jwt");
        if(!token){
            navigate("./signup")
        }

        // fetching all posts 
        fetch("http://localhost:5000/allposts",{
            headers:{
                "Authorization": "Bearer " + localStorage.getItem("jwt")
            }
        }).then(res=>res.json())
        .then(result => setData(result))
        .catch(err => console.log)

    },[navigate]);

    // to show  and hide comments
    const toggleComment =(posts)=>{
        if(show){
            setShow(false)
        }else{
           
            setShow(true)
            setItem(posts)

        }
    }

    const likePost =(id)=>{
        fetch("http://localhost:5000/like",{
            method:"put",
            headers:{
                "Content-Type":"application/json",
                Authorization: "Bearer "+ localStorage.getItem("jwt")

            },
            body:JSON.stringify({
                postId:id
            })
        }).then(res=>res.json())
        .then((result)=>{
            const newData = data.map((posts)=>{
                if(posts._id === result._id){
                    return result
                }else{
                    return posts
                }

            })
            setData(newData)
            console.log(result)
        })

    }


    const unlikePost =(id)=>{
        fetch("http://localhost:5000/unlike",{
            method:"put",
            headers:{
               "Content-Type": "application/json",
                Authorization: "Bearer " + localStorage.getItem("jwt")
            },
            body:JSON.stringify({
                postId:id
            })
        }).then(res=>res.json())
        .then((result)=>{
            const newData = data.map((posts)=>{
                if(posts._id === result._id){
                    return result
                }else{
                    return posts
                }

            })
            setData(newData)
            console.log(result)
        });

    };

    // function to make comment
    const makeComment =(text,id) =>{
        // console.log("postId bheja:", id);      
        fetch("http://localhost:5000/comment",{
            method:"put",
            headers:{
                "Content-Type":"application/json",
                Authorization: "Bearer "+ localStorage.getItem("jwt")

            },
            body:JSON.stringify({
                
                postId:id, 
                text:text
            })
        }).then(res=>res.json())
        .then((result)=>{
            const newData = data.map((posts)=>{
                if(result && posts?._id === result._id){
                    return result
                }else{
                    return posts
                }

            })
            setData(newData)
            console.log(result)
        })
    }

    return(
        <div className="home">
            {/* card */}
            {
                Array.isArray(data) && data.map((posts)=>{
                    return(
                         <div className="card" key={posts._id}>
                {/* card header */}
                <div className="card-header">
                    <div className="card-pic">
                        <img src={josh} alt=""/>

                    </div>
                    <h5>{posts.postedBy.name}</h5>

                </div>
                {/* card image upload */}
                <div className="card-image">
                    <img src={posts.photo} alt=""/>
                </div>
                {/* card contant */}
                <div className="card-content">
                    { 
                        posts.likes.includes(JSON.parse(localStorage.getItem("user"))._id)
                        ?
                        (<span className="material-symbols-outlined
                          material-symbols-outlined-red" onClick={()=>{unlikePost(posts._id)}}>heart_smile</span>)
                          :(<span className="material-symbols-outlined" onClick={()=>{likePost(posts._id)}}>favorite</span>
                    )

                    }
                    
                    <p>{posts.likes.length} Likes</p>
                    <p>{posts.body}</p>
                    <p style={{fontWeight:"bold" , cursor:"pointer"}} onClick={()=>{toggleComment(posts)}}>View all comment</p>

                </div>

                {/* add commant */}
                <div className="add-comment">
                    <span className="material-symbols-outlined">add_reaction</span>
                    <input type="text" placeholder="Add a comment" value={comment} onChange={(e)=>{setComment(e.target.value)}}/>
                    <button className="comment" onClick={()=>{makeComment(comment,posts._id)}}>Post</button>
                    

                </div>
            </div>

                    )
                })
            }
           
           {/* show comments  */}
           {show&&(
           <div className="showComment">
            <div className="container">
                <div className="postPic">
                    <img src={item.photo} alt="pic"></img>
                </div>
                <div className="details">
                     {/* card header */}
                <div className="card-header" style={{borderBottom:"1px solid #00000029"}}>
                    <div className="card-pic">
                        <img src={josh} alt=""/>

                    </div>
                    <h5>{item.postedBy.name}</h5>

                </div>
                {/* commentSection */}

                <div className="comment-section"style={{borderBottom:"1px solid #00000029"}}>
                    {item.comments.map((comment)=>{
                       return( <p className="comm">
                        <span className="commenter" style={{fontWeight:"bolder"}}>{comment.postedBy.name} </span>
                        <span className="commentText">{comment.Comment}</span>
                    </p>)

                    })}
                    
                </div>

                 {/* card contant */}
                <div className="card-content">
                    
                    
                    <p>{item.likes.length} Likes</p>
                    <p>{item.body}</p>

                </div>
                 {/* add commant */}
                <div className="add-comment">
                    <span className="material-symbols-outlined">add_reaction</span>
                    <input type="text" placeholder="Add a comment" value={comment} onChange={(e)=>{setComment(e.target.value)}}/>
                    <button className="comment" >Post</button>
                    

                </div>
                </div>
            </div>
            <div className="close-comment" onClick={()=>{toggleComment()}}>
                <span className="material-symbols-outlined material-symbols-outlined-comment">close</span>
            </div>
           </div>)
           }
        </div>
    )
}