import React from "react";

function ListSeaFood(props){
    var myLists = props.myLists;
    var listItems = myLists.map((myList) =>
        <li>{myList}</li>
    );
    return(
        <div>
            <h2>Minh họa React Map</h2>
                <ul>{listItems}</ul>
        </div>
    );
}
export default ListSeaFood;