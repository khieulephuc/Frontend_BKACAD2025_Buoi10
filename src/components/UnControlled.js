import React, {Component} from "react";
class App extends React.Component{
    constructor(props){
        super(props);
        this.updateSubmit = this.updateSubmit.bind(this);
        this.input = React.createRef();
    }
    updateSubmit(event){
        alert("Không được để trống: ");
        event.preventDefault();
        }
        render(){
            return(
                <form onSubmit={this.updateSubmit}>
                    <h3>Minh họa Uncontrolled Form</h3>
                    <label>Họ tên:
                        <input type="text" ref={this.input} />
                    </label><br />
                    <label>Lương:
                        <input type="text" ref={this.input}/>
                    </label><br />
                    <label>Địa chỉ:
                        <input type="text" ref={this.input}/>
                    </label><br />
                    <input type="submit" value="Đăng ký" />
                </form>
            );
        }
    }
export default App;