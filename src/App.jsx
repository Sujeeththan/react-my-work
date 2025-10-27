import About from "./pages/about";
import Contact from "./pages/contact";
import NotFound from "./pages/NotFound";

import "./App.css";
import Navbar from "./componants/navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Header from "./componants/Header";
import Footer from "./componants/footer";
import FormValidation from "./componants/form/FormValidation";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/formvalidation" element={<FormValidation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
