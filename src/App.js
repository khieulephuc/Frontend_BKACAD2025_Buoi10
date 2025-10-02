import logo from './logo.svg';
import './App.css';
import React, {Component} from 'react';
import DemoProps from './components/DemoProps';
import ListSeaFood from './components/DefaultProps';
import MyStyles from './components/MyStyles';
import TieuVyStyle from './components/TieuVyStyle';
import DemoCssModules from './components/DemoCssModules';
import UnControlled from './components/UnControlled';
import ControlForm from './components/ControllForm';
import Map from './components/Map';
import Lab1 from './components/Lab1';
import Lab1_2 from './components/Lab1_2';

class App extends React.Component{
 constructor(){
    super();
  }
  render(){
    // var myLists = ['Gà chiên bơ tỏi' , 'Ốc om chuối đậu' , 'Cua Alaska nướng phomai',
    // 'Tôm chiên'];
    return(
      // <DemoProps name="Duy Mạnh" address="Đông Anh" age="29" gender="male"></DemoProps>
      // <MyStyles></MyStyles>
      // <TieuVyStyle></TieuVyStyle>
      // <DemoCssModules></DemoCssModules>
      // <UnControlled></UnControlled>
      // <ControlForm></ControlForm>
      // <Map myLists = {myLists}/>
      // <Lab1></Lab1>
      <Lab1_2></Lab1_2>
    );
  }
}

// const App =()=>{
//   return(
//     <div className='App'>
//         {/* <ListSeaFood></ListSeaFood> */}
//     </div>
//   );
// }

export default App;
