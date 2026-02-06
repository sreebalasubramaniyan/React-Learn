import propTypes from 'node_modules/prop-types';
function Student(props){
    return(
        <div>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.isStudent ? "YES":"NO"}</p>
        </div>
    )
}

Student.propTypes = {
    name: propTypes.string,
    age: propTypes.number,
    isStudent: propTypes.bool,
}
Student.defaultProps = {
    name: 'Guest',
    age: 0,
    isStudent: false,
}
export default Student;