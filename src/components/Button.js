import React from "react";

// Định nghĩa button component dưới dạng functional component
const Button = (props) =>{
    return(
        <input type="button" value={props.label} />
    );
};
export default Button;