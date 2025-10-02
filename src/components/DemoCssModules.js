import React from "react";
import ReactDOM from "react-dom";
import style from '../style.module.css';

class App extends React.Component{
    render(){
        return(
            <div>
                <h1 className={style.mystyle}>Bánh canh ghẹ & lâu Thái chua cay</h1>
                <p className={style.parastyle}>Chân gà tắc & Nem chua rán</p>
                <p className={style.tonystyle}>Vịt quay Bắc Kinh & Gà nướng lu</p>
            </div>
        )
    }
}
export default App;