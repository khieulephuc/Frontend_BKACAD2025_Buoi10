import React, {Component, Suspense} from "react";
class ControlForm extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            vip: true,
            quantity: 5,
            name: '',
            address:''
        };
        this.handleInputChange = this.handleInputChange.bind(this);
    }
    handleInputChange(event){
        var target = event.target;
        var value = target.type === 'checkbox' ? target.checked : target.value;
        var name = event.name;
        this.setState({
            [name]: value
        });
    }
    render(){
        return(
            <form action="">
                <h1>Minh họa về Multipie Input Controlled Form</h1>
                <label>Họ tên:
                    <input type="text" name="txtname"
                    value={this.state.name} onChange={this.handleInputChange}/>
                </label><br />
                <label>VIP:
                    <input type="checkbox" name="vip"
                    value={this.state.vip} onChange={this.handleInputChange}/>
                </label><br />
                <label>Số lượng:
                    <input type="number" name="quantity"
                    value={this.state.quantity} onChange={this.handleInputChange}/>
                </label><br />
                <label>Địa chỉ:
                    <input type="text" name="txtaddress" cols={35}
                    rows={35} value={this.state.address} onChange={this.handleInputChange}/>
                </label>
                <input type="submit" value="Đăng ký"/>
            </form>
        );
    }
}
export default ControlForm;