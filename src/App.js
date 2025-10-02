import logo from './logo.svg';
import './App.css';
import React,{Component} from 'react';
import DemoComponents from './Components/DemoComponents.js';


class App extends React.Component{
  constructor(){
    super();
  }
  render(){
    return(
      <DemoComponents/>
    );
  }
}

export default App;
