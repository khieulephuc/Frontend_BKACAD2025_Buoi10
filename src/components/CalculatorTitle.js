import React from "react";

// Create functional Component
const CalculatorTitle = (props) =>{
    return(
        <div className="calculator-title">{props.value}</div>
    );
};
export default CalculatorTitle;