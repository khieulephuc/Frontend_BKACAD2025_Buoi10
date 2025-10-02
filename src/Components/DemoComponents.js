import React, {Component} from "react";
class App extends React.Component{
    constructor(){
        super();
        this.state = {
            data:
            [
                {
                    "name": "Tôm hùm bỏ lò phomai"
                },
                {
                    "name":"Cua hoàng đế Alaska"
                },
                {
                    "name":"Lẩu hải sản"
                },
                {
                    "name":"Mực ống sào tỏi cần tây"
                },
                {
                    "name":"Ghẹ hấp sả"
                },
                {
                    "name":"Tu hài nướng mỡ hành"
                },
            ]
        }
    }
    render(){
        return(
            <div>
                <SeaFoodName/>
                <ul>
                    {this.state.data.map((item) => <List data = {item}/>)}
                </ul>
            </div>
        );
    }
}
class SeaFoodName extends React.Component{
    render(){
        return(
            <div>
                <img src="https://lh3.googleusercontent.com/gps-cs-s/AC9h4nof3MVckQTe0Qo98kINd3r77xr6oBfHzltpsQEcO3qFCfwEbxMUNVAlQIg0ZI_s4RZkI4Hq6QFR1JM4syxjwuQK8D7_GzElWmC9rfBTxajYZYDwbg-iGgD8U3bumVJ2HdWWLezB=s1360-w1360-h1020-rw"
                 width="350" height="400"/>
                <h1><font color="blue">Tên món hải sản</font></h1>
            </div>
        );
    }
}
class List extends React.Component{
    render(){
        return(
            <ul>
                <li><font color="orange">{this.props.data.name}</font></li>
            </ul>
        );
    }
}
export default App;