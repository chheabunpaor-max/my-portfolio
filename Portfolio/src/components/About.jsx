import React from 'react'
import {useState, useEffect} from 'react';
import "../css/About.css";

import {
  GraduationCap,
  MapPin,
  BriefcaseBusiness
} from "lucide-react";

const About = () => {
    const [IsExpanded, SetIsExpanded] = useState(false);

    const [changeAppearance, setChangeAppearance] = useState(false);

    const Description = "  Hi! I'm a passionate aspiring Full-Stack Developer who enjoys building modern, responsive, and user-friendly web applications. I work with React to create interactive frontends and C# with ASP.NET Core to develop backend APIs and manage data using SQL Server. I'm continuously improving my programming skills, exploring new technologies, and learning how to write clean, maintainable code. I enjoy solving problems, turning ideas into real applications, and challenging myself to become a better developer every day. My goal is to build useful applications that provide great user experiences while continuing to grow as a software developer. " ;
    

    useEffect(() => {
    const target = document.getElementById("a");

    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setChangeAppearance(entry.isIntersecting);
      },
      {
        threshold: 1,
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="About" className="About-Me" >
      <h1 id="a" className={changeAppearance ? "title active" : "title"}>About Me</h1>
      <div className="About" >

        <p  className="Description-About">
       {
        IsExpanded ?
        Description : Description.slice(0,400) + "..."
       }
       <button onClick={() => SetIsExpanded(!IsExpanded)}>
        {IsExpanded? "View Less" : "View More" }
       </button>
      </p>

      <div className="Education">

        <div class="Educate-Icon">
          <GraduationCap size={60}/>
          <h2 >
            Education
          </h2>
          <p>Computer Science <br />
             (University/College)
          </p>
        </div>

        <div class="Educate-Icon">
          <MapPin size={60} />
          <h2 >
            Location
          </h2>
          <p>Phnom Penh</p>
        </div>

        <div class="Educate-Icon">
          <BriefcaseBusiness size={60} />
          <h2 >
            Experience
          </h2>
          <p>Personal Project</p>
        </div>
        
        
      </div>

      </div>
      
    </section>
  )
}

export default About
