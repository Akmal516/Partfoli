import logo from './logo.svg';
import './App.css';
import Header from './Companents/Header/Header';
import Section from './Pages/Section/Section';
import Artical from './Pages/Artical/Artical';
import Services from './Pages/Services/Services'
import About from './Pages/About/About';

import Projects from './Pages/Aside/Aside';
import Aside from './Pages/Aside/Aside';
import Users from './Pages/Users/Users';
import FAQ from "./Pages/Nav/Nav"
import Footer from './Companents/Footer/Footer';
function App() {
  return (
    <div className='container'>
      <Header/>
      <Section/>
      <Services/>
        <Artical/> 
      <Projects/>
      <About/>
      <Users/>
<FAQ/>
      <Footer/>
    </div>
  )
  }
export default App;
