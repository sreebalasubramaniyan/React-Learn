// this is module style
// import styles from './Button.module.css'

const styles = {
    padding: "10px",
    border: "none",
    borderRadius: '5px',
    backgroundColor: "rgb(27, 198, 255)",
    fontSize: '30px',
    cursor: 'pointer',
}
function Button(){
// function clicked
    // without para
    const handleClick=()=>{
        console.log("Hey Iam button!")
    }
    // without para
    const handleClick2 = (name)=>{console.log("Hellow "+name)};
    
// event handler
    const handleClick_e= (e) => e.target.backgroundColor="red";
    
    
    
    return(
        // u can use also onDoubleClick
        <button onClick={(e)=>handleClick_e(e)} style={styles}>Click me</button>
    );


}

export default Button;