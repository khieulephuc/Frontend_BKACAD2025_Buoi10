import React, {Component} from 'react';
import {Button, ButtonDropdown, DropdownToggle, DropdownMenu, DropdownItem} from 'reactstrap';

class ThemeSwitcher extends Component{
    state = { theme: null, dropdownOpen: false }

    toggleDropdown = () =>{
        this.setState({ dropdownOpen: !this.state.dropdownOpen });
    }
    // function nay sau khi goi se reset state
    resetTheme = evt => {
        evt.preventDefault();
        this.setState({theme: null});
    }

    // function nay khi duoc goi se thiet lap state
    chooseTheme = (theme, evt) =>{
        evt.preventDefault();
        this.setState({ theme });
    }
    render(){
        var { theme, dropdownOpen } = this.state;
        var themeClass = theme ? theme.toLowerCase() : 'secondary';

        return(
            <div className="d-flex flex-wrap justify-content-center align-item-center">

                <span className={`h1 mb-4 w-100 text-center text-${themeClass}`}>{theme || 'Default'}</span>

                <ButtonDropdown isOpen={dropdownOpen} toggle={this.toggleDropdown}>
                    <Button id="caret" color={themeClass}>{theme || 'Custom'}Theme</Button>
                    <DropdownToggle caret size="lg" color={themeClass}/>
                    <DropdownMenu>
                        <DropdownItem onClick={e => this.chooseTheme('Primary', e)}>Primary Theme</DropdownItem>
                        <DropdownItem onClick={e => this.chooseTheme('Dark', e)}>Dark Theme</DropdownItem>
                        <DropdownItem onClick={e => this.chooseTheme('Warning', e)}>Warning Theme</DropdownItem>
                        <DropdownItem onClick={e => this.chooseTheme('Danger', e)}>Danger Theme</DropdownItem>
                        <DropdownItem onClick={e => this.chooseTheme('Success', e)}>Success Theme</DropdownItem>
                        <DropdownItem onClick={e => this.chooseTheme('Info', e)}>Info Theme</DropdownItem>
                        <DropdownItem divider/>
                        <DropdownItem onClick={this.resetTheme}>Default Theme</DropdownItem>
                    </DropdownMenu>
                </ButtonDropdown>
            </div>
        );
    }
}

export default ThemeSwitcher;