function UserGreeting(props){
    return (
        props.isLoggedin ? (<h1>Welcome {props.username}</h1>):<h2>Please Login...</h2>
    )
}

export default UserGreeting;