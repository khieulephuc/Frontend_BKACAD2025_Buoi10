import React, { Component } from "react";

class App extends React.Component{
    render(){
        return(
            <div>
                <font color="blue">
                    <h2>Họ tên: {this.props.name}</h2>
                    <h2>Địa chỉ:{this.props.address}</h2>
                    <h2>Tuổi: {this.props.age}</h2>
                    <h2>Giới tính: {this.props.gender}</h2>
                    <p>
                        <h3>
                            Danh sách các món hải sản: Bào ngư, Cua bể sốt me,
                           Gà rang muối, Mực rim me
                        </h3>
                    </p>
                </font>
            </div>
        );
    }
}
export default App;