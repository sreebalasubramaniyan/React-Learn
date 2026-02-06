function List(){
    const fruits = ["apple","orange","banana","coconut","pineapple"];
    // we need to assign unique key every items 
    const calories = [{name:"apple",cal:5},
        {name:"banana",cal:8},
        {name:"cherry",cal:7},
        {name:"orange",cal:18}]
    // sorting
    calories.sort((a,b) => a.name.localeCompare(b.name)); // alphatical
    calories.sort((a,b) => b.name.localeCompare(a.name));

    // by the calories
    calories.sort((a,b)=>a.cal-b.cal);
    const listItems = calories.map(item=><li key={item.name}>{item.name}: {item.cal}</li>)
    return (<ol>{listItems}</ol>);
}

export default List; 

























