import React, {Component} from "react";

class Seafood extends Component{
    render(){
        return(
            <div className="coin">
                <img src={this.props.info.imgSrc} style={{width:"500px", height:"500px"}} />
            </div>
        )
    }
}
export default Seafood;