
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Food from "./components/Food.jsx";
import Card from "./components/Card.jsx";
import DreamJobCard from "./components/DreamJobCard.jsx";
import InterestCard from "./components/InterestCard.jsx";
import './App.css'
import skyline from "./assets/skyline.jpg"

function App() {

  const yourName = "Ezra";

  const currentYear = 2026;

  const favcolor = "blue";

  return (

    <div>
      <Header />
      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I'm learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <p>Things I am excited about with React:</p>
      <ul>
        <li>Learning UX design</li>
        <li>Building interactive interfaces</li>
        <li>Learning React</li>
      </ul>
      <p>My favorite color is {favcolor}.</p>
      <Food />
      <img src={skyline} alt="Skyline" width="300" height="300" />

      <Card />
      <DreamJobCard />
      <InterestCard />

      <Footer />
    </div>

  );

}

export default App;
