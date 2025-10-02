import logo from './logo.svg';
import './App.css';
import Banner from './components/Banner';
import Avatar from './components/Avatar';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
       {/* <Banner></Banner> */}
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
       <h1>Tôm hùm bỏ lò phomai - Cua bể sốt me - Súp bào ngư</h1>
       <h1>Văn Quyết - Duy Mạnh - Quang Hải - Tiến Linh</h1>
      </header>
      <Footer></Footer>
      <Avatar></Avatar>
    </div>
  );
}

export default App;
