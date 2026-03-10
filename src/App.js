import React from 'react';
import Navbar from './Navbar';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './home';
import About from './about';
import Footer from './Footer';
import Help from './help';
import Whatwedo from './whatwedo';
import Anotherpage from './Anotherpage';
import Adoptapet from './adoptapet';
import Contact from './contact';

const App = () => {
  return (
    <Router>
    <div>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/whatwedo" element={<Whatwedo/>} />
          <Route path="/help" element={<Help />} />
          <Route path="/another-page" element={<Anotherpage />} />
          <Route path="/adoptapet" element={<Adoptapet />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Footer Component */}
      <Footer />
    </div>
  </Router>
  );
}

export default App;
