import React from 'react'
import NavBar from "./NavBar.jsx";
import Photo from "../assets/Photo.webp";
import "../css/Home.css";
import { Link, MessageCircle, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
const Home = () => {
  return (
    <>
      

      <section id="Home" className="Container-Header-Page">
        
        <div className="Container-Header">

            
                <img src={Photo} alt="owner's Photo" />
            

        <section className="Hero-Description">
            <p>
                Hello, I'm
            </p>
            <h1>
                Chhea Bunpaor
            </h1>
            <p>
                Full Stack Developer
                <br />
                <span>
                    I built modern web application with C#, ASP.NET Core, React and turning idea into real products. 
                </span>
            </p>

            <div>
                <a 
                href="https://github.com/chheabunpaor-max"
                target="_blank"
                rel="noopener noreferrer"
                className="Project-Link"
                >
                    View My Projects
                </a>
                <a
                 href="/CV.pdf" 
                 download="CV.pdf"
                 className="Download-Button"
                
                 >
                    Download CV
                </a>
            </div>
            <button>
                <FaGithub size={30} className="socialicon" />
            </button>
            <button>
                <FaLinkedin size={30} className="socialicon" />
            </button>
            <button>
                <Mail size={30}className="socialicon" />
            </button>

        </section>

        </div>

        


      </section>
    </>
  )
}

export default Home
