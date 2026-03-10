// src/pages/HomePage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './home.css'; // Optional: for styling


const HomePage = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    console.log("Button clicked!");
    navigate('/another-page');
  };

  const handleClickA = () => {
    navigate('/whatwedo');
  };

  const handleClickB = () => {
    navigate('/help');
  };
  
  
  return (
    <div className="home">
      <img src="/images/homeee.jpg" alt="Home Banner" className="homee" />
      <div className="overlay-text">Your support makes us save precious lives!</div>
      <button onClick={handleClick} className="overlay-button">Donate Now</button>
      
    <div class="main-container">
    <div class="long-container">
      <h1>Helped animals so far</h1>
      <img src="/images/totall.png" alt="img"/>
        <h3>& we have a long way ahead</h3>
        <p>From 2022,AWO is working to mitigate animal suffering and to promote a more animal-sympathetic culture. With your support, we have managed to save the lives of more than 2500 gentle animals and have provided sanctuary to hundreds of them.</p>
        <button onClick={handleClick} className="btnnn">Donate now</button>
    </div>
    <div class="side-containers">
        <div class="side-container">
            <div class="part1">
              <img src="/images/h1.png" alt="h1" className="h1-img"/>
              <h1>Healthy food</h1>
              <p>It's a daily struggle to arrange more than 1000 kg of pet food for our 100+ shelter animals every month. Help us by buying food for our dogs!</p>
            </div>
            <div class="part2">
            <img src="/images/h2.png" alt="h2" className="h2-img"/>
              <h1>Street Water Bowls</h1>
              <p>Every year, many street animals die of thirst and dehydration. Help us distribute water bowls for animals to the local community.</p>
            </div>
            </div>
            </div>
            </div>
            <div className="home-container">
            <div className="home-image">
                <img src="/images/learn.png" alt="learnmore" className="learn-img"/>
           </div>
            <div className="home-text">
               <h2>Your Help Makes it All Possible!</h2>
                  <p>Every year we get hundreds of thousands of calls to rescue animals in distress. We rescue, treat, rehabilitate and provide sanctuary to helpless animals from the streets of Surat..</p>
                  <p>We assist the local community make Surat safer and happier for street animals. Your help can make us do more for more animals in need. .</p>
                  <button onClick={handleClickA} className="learnmore">Learn more</button>
            </div>
          </div>
          <div className="home-container1">
            <div className="home-text1">
              <img src="/images/one.png" alt="one" className="one-img"/>
              <h2>Donate from our wishlist</h2>
              <p>Every little things you donate, adds to the comfort and care of our recovering animals.</p>
              <a href="https://www.amazon.in/hz/wishlist/ls/1YW8B8BGZTSNI/ref=hz_ls_biz_ex" target="_blank" rel="noopener noreferrer">
              <button className="clickhere">Click here</button>
              </a>
           </div>
            <div className="home-text2">
            <img src="/images/two.png" alt="two" className="two-img"/>
               <h2>Sponsor a rescued dog</h2>
                  <p>Offer a rescued dog another chance! Help us save helpless animals from the street.</p>
                  <button onClick={handleClickB} className="clickhere1">Click here</button>
                  </div>
              </div>
              <div className="container">
      <div className="text-section">
        <h1>A World without Animal Suffering</h1>
        <p>AWO envisions a world without animal abuse and neglect, where animals are treated with compassion and love, where the diseases that nature has inflicted on them are addressed promptly and sincerely. And till that is achieved, AWO shall work tirelessly to mitigate animal suffering by rescue, treatment, rehabilitation, and adoption efforts.</p>
        <button onClick={handleClick} className="donatenow">Donate Now</button>
      </div>
      <div className="video-section">
        <h2>Watch this Video</h2>
        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/embed/Eo51lDZlRGs&t"
          title="YouTube video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
        </div>
        </div>
    </div>
  );
};

export default HomePage;
