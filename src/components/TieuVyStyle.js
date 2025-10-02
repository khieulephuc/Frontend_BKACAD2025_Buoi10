import React, {Component} from "react";
import style from '../index.css';

class TieuVyStyle extends Component{
    constructor(props){
        super(props);
        this.state = {
            isClassActive: false,
        };
    }

    // Hàm dùng để toggle class
    toggleClass = () =>{
        this.setState({
            isClassActive: !this.state.isClassActive
        });
    }

    state = {
        flag: true
    };

    handleUpdate = () => {
        this.setState(prevstate => ({flag: !prevstate.flag}));
    };

    render(){
        var flag = this.state.flag;
        return(
            <div>
                <button onClick={this.handleUpdate}>Hiển thị Box</button>
                <div className={`box ${flag === false ? "" : "hidden"}`}>
                    <p>Bấm lên Button để ẩn hoặc hiện props</p>
                </div>


                <div className="mainDiv">
                    {/* Nếu isActive = true: sẽ add active class cho h1
                    ngược lại sẽ remove active class */}

                    <h1 className={this.state.isClassActive ? 'active' : ''}>
                        Messi - Ronaldo - Di Maria - Ozil - Yamal - Olmo -
                        Enzo Fernandez - Công Vinh - Văn Quyết - Neymar - Tiểu Vy
                    </h1>
                    <button className="button"
                    onClick={this.toggleClass}>Bấm để Toggle Class</button>
                </div>
            </div>
        );
    }
}
export default TieuVyStyle;