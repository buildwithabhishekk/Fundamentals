import Footer from "./components/Footer";
import Navbar from "./components/Navbar";


function App() {

  return (
    <>
      <Navbar title="My App" description="A simple React app" />
      <div>
        <img src="hero.png" alt="Hero" />
      </div>
      <div className="github" style= {{overflow: "hidden"}}>
        <img
          src="github.png"
          alt="github"
          style={{ marginTop: "20px", width: 100, height: 100}}
        />
      </div>
      <Footer />
    </>
  );
}

export default App;
`
  `