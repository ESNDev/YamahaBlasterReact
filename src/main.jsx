import { createRoot } from 'react-dom/client';
import {useState} from 'react';
import './index.css';

function App() {
  const [page, setPage] = useState(0);

  if(page === 0){
    return (
      <div id="MainContainer">
        <h1>Yamaha Blaster Service Manual</h1>
        <div id="ButtonContainer">
          <button onClick={() => setPage(1)}>Chapter 1: General Information</button>
          <button onClick={() => setPage(2)}>Chapter 2: Specifications</button>
          <button onClick={() => setPage(3)}>Chapter 3: Inspection / Adjustments</button>
          <button onClick={() => setPage(4)}>Chapter 4: Engine</button>
          <button onClick={() => setPage(5)}>Chapter 5: Carburetor</button>
          <button onClick={() => setPage(6)}>Chapter 6: Chassis</button>
          <button onClick={() => setPage(7)}>Chapter 7: Electrical</button>
          <button onClick={() => setPage(8)}>Chapter 8: Troubleshooting</button>
        </div>
      </div>
    )
  }

  if(page === 1){
    return (
      <div id="MainContainer">
        <button id="BackButton" onClick={() => setPage(0)}>Return Home</button>
        <br/>
        <br/>
        <br/>
        <h1>General Information</h1>
        <div id="ImageContainer">
          <img src="generalinfo.jpg"/>
          <img src="generalinfo2.jpg"/>
          <img src="generalinfo3.jpg"/>
          <img src="generalinfo4.jpg"/>
          <img src="generalinfo5.jpg"/>
          <img src="generalinfo6.jpg"/>
          <img src="generalinfo7.jpg"/>
        </div>
      </div>
    )
  }

}

createRoot(document.getElementById('root')).render(<App />)