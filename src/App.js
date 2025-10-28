import logo from './logo.svg';
import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { dec, inc } from './redux/reducer/simpleCounter';

function App() {
  const data = useSelector(state => state.employee);
  const intitialCount = useSelector(state=>state.counter);
  const dispatch = useDispatch()
  console.log(data,intitialCount,"checkinng the dat...")

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>
          {intitialCount}
        </h1>
       <button
       onClick={()=>{dispatch(inc())}}
       >Increement</button>
       <div>

       </div>
       <button
       onClick={()=>{dispatch(dec())}}
       >Decreement</button>
      </header>
    </div>
  );
}

export default App;
