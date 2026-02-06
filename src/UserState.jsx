import React,{useState} from 'react';
function MyComp(){
    const [name,setName] = useState("Guest");
    const [age,setAge] = useState(0);

    const update = (Name,Age)=>{
        setName(Name);
        setAge(Age);
    }
    const style_div={
        display : 'flex',
        flexDirection: 'column',
        width : "1000px",


    }
    const style_ele={
        display : 'grid',
        gridTemplateColumns: "600px 1fr",
        marginBottom: '20px',
    }
    const style_p={
        margin:'0px',
    }
    const button={
        padding: '10px',
        fontSize: '30px',
        borderRadius: '6px',
        border:'none',
        cursor: 'pointer'
    }
    return (
        <div style={style_div}>
            <div style={style_ele}>
            <p style={style_p}>Enter the Name : </p>
            <input style = {{fontSize:'20px'}} className="input"></input>
            </div>

            <div style={style_ele}>
            <p style={style_p}>Enter the Age : </p>
            <input style = {{fontSize:'20px'}} className="age"></input>
            </div>
            
           
            <div>
            <p style={style_p}>Name: {name}</p>
            <p style={style_p}>Age : {age}</p>
            <button style={button}onClick={()=>update(document.querySelector(".input").value,document.querySelector(".age").value)}>SetName</button>
            </div>
        </div>
    )
}
export default MyComp;