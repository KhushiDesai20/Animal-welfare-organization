import React from 'react';
import './about.css';

const About = () => {
  return (
    <div>
    <img src="/images/about.png" alt="about" className="about" />
    <div className="about-container">
      <div className="about-text">
        <h2>Who we are?</h2>
        <p>Animal welfare organisation is a charitable organization dedicated to the help and welfare of street animals in Surat, Gujarat. AWO was established in October 2022 by co-founders Abhishek Kangriwala & Shivangini Desai..</p>
        <p>In the past 2 years, AWO has grown from a small charity effort to a well-established animal welfare organization which has rescued more than 1500 street animals, and homes more than 200 dogs at its shelter..</p>
      </div>
      <div className="image-container">
      <div className="about-image">
        <img src="/images/welcome.jpg" alt="About" />
        <img src="/images/overlay.png" alt="Overlay" className="overlay-image" />
      </div>
    </div>
    </div>
    <div className="about-container1">
    <div className="about-image1">
      <img src="/images/abhi.jpeg" alt="About" />
    </div>
      <div className="about-text1">
        <h2>Meet our Co-founder Abhishek</h2>
        <p>As a 9-year-old child, our founder Abhishek Kangriwala witnessed the death of a puppy he was taking care of in his street. Despite his best efforts, Abhishek could not save the puppy’s life! The incident left a deep imprint on his psyche and at that formative age, he decided to dedicate his life to animal help so that no street animal has to deal with such cruel fate.</p>
        <p>Abhishek is a Mechanical Engineer besides that he is also a co-founder of AWO. AWO is the manifestation of his childhood resolution in which many incredible generous people joined him, and made AWO what it is today.</p>
      </div>
    </div>
    <div className="about-container2">
      <div className="about-text2">
        <h2>Shivangini, Our Co-founder & Trustee</h2>
        <p>The sight of a suffering animal rattled Shivangini’s soul to the core. Her everyday encounter with human indifference and cruelty towards animals compelled her to help them, despite the unavailability of space, time and resources. All alone, she would pick the animal in pain, take her to other veterinary facility for treatment, and afterwards, allowed her to heal in her house for as much time as the animal needed. But obviously, she could not help all the animals she found in the need of it.</p>
        <p>Shivangini has done engineering in Artificial Intelligence & data science besides that she is also a co-founder & Trustee of AWO.</p>
      </div>
      <div className="about-image2">
        <img src="/images/khushi.jpeg" alt="About" />
      </div>
    </div>
    <h2 className='heading'>Why help AWO?</h2>
    <div className="about-container3">
      <div className="about-box">
      <img src="/images/educate.png" alt="Logo 1" className="logo1" />
      <h1>We educate</h1>
      <p>AWO works to educate visitors in a more inclusive way of coexistence with animals and sensitizes them to the struggles of our community animals on the streets.</p>
      </div>
      <div className="about-box">
      <img src="/images/cure.png" alt="Logo 2" className="logo1" />
      <h1>We cure</h1>
      <p>We have grown from a small act of charity with just 20 animals to an organization with more than 1500 animals helped so far, from a small room to a shelter with nearly 200 permanent resident dogs..</p>
      </div>
      <div className="about-box">
      <img src="/images/collaborate.png" alt="Logo 3" className="logo1" />
      <h1>We collaborate</h1>
      <p>AWO actively participates in programs involving community & government initiatives like making roads safer for animals, street water bowls for animals and many more..</p>
      </div>
      <div className="about-box">
      <img src="/images/prevent.png" alt="Logo 4" className="logo1" />
      <h1>We prevent</h1>
      <p>AWO spays/ neuters and vaccinates against rabies, all the dogs we rescue. This helps in avoiding human-animal conflict arising due to rabies and overpopulation..</p>
      </div>
    </div>
    <div className="about-container4">
    <div className="image-container4">
      <div className="about-image4">
        <img src="/images/aboutt.png" alt="Aboutt"  className="aboutt"/>
        <img src="/images/ok.png" alt="Overlay" className="overlay-image4" />
      </div>
    </div>
    </div>
    </div>
  )

};

export default About;