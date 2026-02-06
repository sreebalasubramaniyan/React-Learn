import React, { useState } from "react";

function Object() {

    const [car, setCar] = useState({
        year: 2024,
        make: "Ford",
        model: "Mustang"
    });

    function handleYearChange(event) {
        setCar({...car, year: event.target.value }); // spread operator
        //better update
        setCar(c =>({...car, year: event.target.value })); // spread operator
    
    }

    function handleMakeChange(event) {
        setCar({...car, make: event.target.value }); // spread operator
    }

    function handleModelChange(event) {
setCar({...car, model: event.target.value }); // spread operator
    }

    return (
        <div>
            <p>Your favorite car is: {car.year} {car.make} {car.model}</p>

            <input type="number" value={car.year} onChange={handleYearChange} />
            <input type="text" value={car.make} onChange={handleMakeChange} />
            <input type="text" value={car.model} onChange={handleModelChange} />
        </div>
    );
}

export default Object;
