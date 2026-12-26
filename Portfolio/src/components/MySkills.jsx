import React from 'react'
import { useState, useEffect } from 'react';
import "../css/MySkills.css";
import htmllogo from "../assets/htmllogo.png";
import csslogo from "../assets/csslogo.webp";
import javascriptlogo from "../assets/javascriptlogo.webp";
import csharplogo from "../assets/csharplogo.webp";
import reactlogo from "../assets/reactlogo.webp";
import dotnetlogo from "../assets/dotnetlogo.webp";
import entitylogo from "../assets/entitylogo.png";
import sqllogo from "../assets/sqllogo.webp";
import mysqllogo from "../assets/mysqllogo.webp";
import c from "../assets/c.png";
import javalogo from "../assets/javalogo.png";
import python from "../assets/python.png";


const MySkills = () => {

    const [changeAppearance, setChangeAppearance] = useState(false);

    useEffect(() => {
        const target = document.getElementById("b");
    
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
    <section  id="Skills" className="MySkills">
      <h1 id="b" className={changeAppearance ? "title active" : "title"} >
        MySkills
      </h1>

      <div className="Grid-Container-Skills">
        
        <figure className="Skills-Card">
            <img src={htmllogo} alt="HTML" width="50" />
            <figcaption> HTML </figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={csslogo} alt="CSS"  width="50"/>
            <figcaption> CSS </figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={javascriptlogo} alt="JavaScript" width="60"/>
            <figcaption> JavaScript </figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={csharplogo} alt="C#" width="70"/>
            <figcaption> C# </figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={dotnetlogo} alt="ASP.NET Core"  width="100"/>
            <figcaption> ASP.NET Core </figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={reactlogo} alt="React" width="90"/>
            <figcaption> React </figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={entitylogo} alt="Entity Framework" width="70" />
            <figcaption> Entity Framework </figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={sqllogo} alt="SQL Server" width="80" />
            <figcaption> SQl Server</figcaption>
        </figure>

        <figure className="Skills-Card">
            <img src={mysqllogo} alt="MySQL" width={90}/>
            <figcaption> MySQl </figcaption>
        </figure>
      
        <figure className="Skills-Card">
            <img src={c} alt="c" width={70}/>
            <figcaption> C++ </figcaption>
        </figure>
      
        <figure className="Skills-Card">
            <img src={javalogo} alt="Java" width={70}/>
            <figcaption> Java </figcaption>
        </figure>
      
        <figure className="Skills-Card">
            <img src={python} alt="python" width={70}/>
            <figcaption> Python </figcaption>
        </figure>
      </div>


    </section>
  )
}

export default MySkills
