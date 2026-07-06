import logo from './logo.svg';
import './App.css';
import React from 'react';

function AppHeader(){
  return (
    <header>
      <h1>Candra - Tech Portfolio</h1>
      <p>Welcome to my website page</p>
      <hr />
    </header>
    );
}

function ProfileSection(){
  const developerData = {
    fullName: "Candra",
    specialist: "React.js",
    targetCountry: "Tokyo, Japan",
    jobStatus: "Available for International Opportunities"
  };

  const { fullName, specialist, targetCountry, jobStatus } = developerData;

  return (
    <section>
      <h2>About Me</h2>
      <p><strong>Name: </strong> {fullName} </p>
      <p><strong>Specialist: </strong> {specialist} </p>
      <p><strong>Target: </strong> {targetCountry} </p>
      <p><strong>Status: </strong> {jobStatus} </p>
      <hr />
  </section>
  );
}

function SkillSection(){
  const mySkills = ["Javascript ES6", "React JSX", "React Components", "Asynchronous Fetch API"];

  return(
    <section>
      <h2>Techinal Skill</h2>
      <ul>
        {mySkills.map((skill, index) =>(
            <li key={index}>{skill}</li>
          ))}
      </ul>
  </section>
  );
}

function App() {
  return (
    <>
      <AppHeader />

      <ProfileSection />

      <SkillSection />

      <footer>
        <p>Created by Candra using react.js</p>
      </footer>
    </>
  );
}

export default App;
