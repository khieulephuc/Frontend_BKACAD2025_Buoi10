import React from "react";
import ReactDOM from'react-dom';

class App extends React.Component{
    render(){
        return(
            <div>
                <h2 style={{color:'white', backgroundColor: "red",
                    textDecoration: 'underline'}}>Lẩu cua bể</h2>
                <p style={{color:"yellow", backgroundColor:"navy", textTransform:"uppercase",
                    textAlign:"right"}}>Cháo bào ngư & Sup tu hài</p>
            </div>
        );
    }
}
export default App;