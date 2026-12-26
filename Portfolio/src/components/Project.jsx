import React from 'react'
import {useState, useEffect} from 'react';
import "../css/Project.css";

import Personalproject from "../assets/Personalproject.png";
import PersonCrud from "../assets/PersonCrud.png";

const Project = () => {

  const [changeAppearance, setChangeAppearance] = useState(false);
  
      useEffect(() => {
          const target = document.getElementById("c");
      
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
    <section id="Project" className="Project">
      <h1 id="c" className={changeAppearance ? "title active" : "title"}>
        Featured Project
      </h1>

      <div className="Project-card-container">

        <figure className="Project-card">
          <img src={Personalproject} alt="SQL Server" />

          <div>

            <figcaption> Restaurant Management System (In Progress)</figcaption>
            <a 
            href="https://github.com/chheabunpaor-max/RestaurantCrud.git"
            target="_blank"
            rel="noopener noreferrer"
            
            >
                View My Projects
            </a>

          </div>
                  
        </figure>

        <figure className="Project-card">
          <img src={PersonCrud} alt="SQL Server" />

          <div>

            <figcaption> PersonCrud Management System </figcaption>
            <a 
            href="https://github.com/chheabunpaor-max/DonetReactCrud.git"
            target="_blank"
            rel="noopener noreferrer"
            
            >
                View My Projects
            </a>

          </div>
                    
        </figure>

      </div>

      
    </section>
  )
}

export default Project
