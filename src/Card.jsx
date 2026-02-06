import profilePic from './assets/sree.jfif';
function Card(){
    return (
        <div className="card">
            <img className="card-image" width="100" alt="profile picture" src={profilePic}></img>
            <h2 className='card-title'>SreeBala</h2>
            <p className='card-detail'>I am Computer Science Student and I love Codeing.</p>
        </div>
    )

}

export default Card;