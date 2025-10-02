import logo from './logo.svg';
import './App.css';
import React, {Component} from 'react';
import DemoBootstrap from './components/DemoBootstrap';
import DemoBootstrap1 from './components/DemoBootstrap1';
import DemoBootstrap2 from './components/DemoBootstrap2';
import 'bootstrap/dist/css/bootstrap.min.css';

class App extends React.Component{
  constructor(){
    super();
  }
  render(){
    return(
      // <DemoBootstrap/>
      // <DemoBootstrap1></DemoBootstrap1>
      <DemoBootstrap2></DemoBootstrap2>
    );
  }
}

export default App;
