function Random() { 
    let number = Math.random() * 100;
    return <h1 style={{'background-color': '#777879'}}>Random no. is {Math.round(number)}</h1>
}

export default Random; 