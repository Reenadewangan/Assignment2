

import React from 'react';
import Gallery from './components/Gallery';

import './App.css';
const PageLayout = () => (
  <div className="Llayout">
        <div className="left-blank">
           
        </div>
    </div>
);
const AboutMeCard = () => (
  <div className="dashboard-card" style={{ width: 520,height:200 }}>
    <div className='dashboard'>
      <div className="dashboard-card-header">
      <button className="tab-selected ">About Me</button>
      <button className="tab">Experiences</button>
      <button className="tab">Recommended</button>
    </div>
    </div>
    <div className="about-description-scroll" style={{ color: "#d9e1f5", fontSize: "15px", marginTop: "14px" }}>
      {/* Replace with your own about info */}
      Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now. <br />
       <br/>  I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a.... Aside from work, I enjoy mountain biking, playing guitar, and exploring the great outdoors with my family. I’m really looking forward to working with you and helping your business grow with Salesforce! Please feel free to reach out to me anytime if you have questions or need assistance. Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now. I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a.... Aside from work, I enjoy mountain biking, playing guitar, and exploring the great outdoors with my family. I’m really looking forward to working with you and helping your business grow with Salesforce! Please feel free Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now. I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a.... Aside from work, I enjoy mountain biking, playing guitar, and exploring the great outdoors with my family. I’m really looking forward to working with you and helping your business grow with Salesforce! Please feel free
    
    </div>
  </div>
);

function App() {
  return (
    <div className="dashboard-layout">
     <div className='left-part'>
      <PageLayout/>
     </div>
      <div className='right-part'>
      <div className="dashboard-row">
        <AboutMeCard />
      </div>
      <div className="dashboard-row">
        <Gallery />
      </div>
      </div>
    </div>
  );
}


export default App;
