import Navbar from "./components/Navbar.jsx";
import Banner from "./components/Banner.jsx";
import Footer from "./components/Footer.jsx";
import FreeBook from "./components/Freebook.jsx";
function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <FreeBook />
      <Footer />
      <div className="h-screen w-full"> placeholder div</div>
    </>
  );
}

export default App;
