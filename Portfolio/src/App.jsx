import React from 'react'
import NavBar from "./components/NavBar.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import MySkills from './components/MySkills.jsx';
import Project from "./components/Project.jsx";
import Contacts from "./components/Contacts.jsx";
const App = () => {
  return (
    <>
      <NavBar />
      <Home />
      <About />
      <MySkills />
      <Project />
      <Contacts />
    </>
  )
}

export default App
