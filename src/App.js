import "./App.css";
import Navbar from "./components/Navbar";
import FooterContact from "./components/FooterContact";
import Footer from "./components/Footer";
import Home from "./components/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Blog from "./components/Blog";

function App() {
  return (
    <Router className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services showHeading={false} />} />
        <Route path="/blog" element={<Blog showHeading={false} />} />
        <Route path="/pricing" element={<Pricing showHeading={false} />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <FooterContact />
      <Footer />
    </Router>
  );
}

export default App;
