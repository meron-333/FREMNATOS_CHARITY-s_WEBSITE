import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Gallery from "./pages/Gallery";
import OurStory from "./pages/OurStory";
import ChildrensCare from "./pages/ChildrensCare";
import Elderlycare from "./pages/Elderlycare";
import Mentalhealth from "./pages/Mentalhealth";
import Programs from "./pages/Programs";
import NewBuilding from "./pages/NewBuilding";
import NewsEvents from "./pages/NewsEvents";
import Sustainability from "./pages/Sustainability";
import GetInvolved from "./pages/GetInvolved";
import Volunter from "./pages/Volunter";
import Membership from "./pages/Membership";
import Partnership from "./pages/Partnership";
import Fundrising from "./pages/Fundrising";
import ContactUs from "./pages/ContactUs";
import Projects from "./pages/Projects";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Donate from "./pages/Donate";



function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/childrenscare" element={<ChildrensCare />} />
        <Route path="/mentalhealth" element={<Mentalhealth />} />
        <Route path="/elderlycare" element={<Elderlycare />} />
        <Route path="/ealderlycare" element={<Elderlycare />} />
        <Route path="/new-building" element={<NewBuilding />} />
        <Route path="/news-events" element={<NewsEvents />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/volunter" element={<Volunter />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/partnership" element={<Partnership />} />
        <Route path="/fundrising" element={<Fundrising />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register" element={<Register />} />
         <Route path="/donate" element={<Donate />} />     
      </Routes>
      <Footer />
    </>
  );
}

export default App;
