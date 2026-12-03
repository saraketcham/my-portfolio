import './App.css'
import cheetahpic from "./assets/cheetah.jpg"

function App() {

  const yourName = "Sara!!";

  const currentYear = 2026;

  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>
    <img src={cheetahpic} alt="Cheetah" />  
    </div>

  );

}


export default App;
