import React from 'react';
class StateCounter extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            count: 0,
        };
    }
    // Hàm tắng giá trị state lên 1
    increment = () =>{
        this.setState((prevState)=>({
            count: prevState.count+1,
        }))
    }
    // hàm giảm giá trị state di 1
    decrement = () =>{
        this.setState((prevState)=>({
             count: prevState.count-1,
        }))
    }
    render(){
        return(
            <div>
                <h1>The current count is: {this.state.count}</h1>
                <button onClick={this.increment}>Increase</button>
                <button onClick={this.decrement}>Decrease</button>
            </div>
        );
    }
}

export default StateCounter;