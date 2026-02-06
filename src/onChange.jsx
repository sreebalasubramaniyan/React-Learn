import React,{useState} from 'react';
import './onChange.css'
function ON_Change(){
    const [name,setName] = useState("");
    function handleEventChange(event){
        setName(event.target.value)
    }

    const [comment,setComment] = useState("comment.");
    function handleCommentChange(event){
        setComment(event.target.value);    
    }

    const [radio,setradio] = useState("male");
    function handle_radio(event){
        setradio(event.target.value)
    }
    return (
        <div>
            <input className="input" value={name} onChange={handleEventChange}></input>
            <p className="Name">Type: {" "+name}</p>

            <textarea onChange={handleCommentChange} placeholder='Enter your thoughts!!'>
            </textarea>
            <p clssName="Name">Comment: {" "+comment}</p>
            <input className="radio"type="radio" name="single" value="male" onChange={handle_radio}></input>
            <label>Male</label>
            <input className="radio" type="radio" name="single" value="female" onChange={handle_radio}></input>
            <label>Female</label>
            
            <p clssName="Name">Sex: {" "+radio}</p>
        </div>
    )
}
export default ON_Change;