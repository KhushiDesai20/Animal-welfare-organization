import React from "react";
import'./help.css';

const Help = () => {
    return (
        <div>
        <img src="/images/help.png" alt="help img" className="help-img" />
          <div className="help-text">
          <h2>Change a dog's life forever!</h2>
          <p>Sponsoring an animal is a wonderful way to provide for an animal even when your circumstances do not allow you to have one in your home.
            In just INR 2500 per month, you can change a disabled, abandoned or abused dog’s life forever. This will cover her food, veterinary care and comfort needs.
            If you would like to sponsor a dog, it is easy! Just click on the picture of a doggie below and you will be taken to the page where you can sponsor her:</p>
        </div>
      
        <div className="help-text1">
      <h2>Why sponsored a rescue dog?</h2>
      </div>

        <div className="help-container">
      <ul className="help-list">
        <li>Sponsoring is a great way to show that although you do not have space for an animal in your home, you have a big one in your heart.</li>
        <li>We will use your contribution to provide the necessary (and some pampering) comforts to your sponsored animal at AWO.</li>
        <li>We can accommodate more rescues with the saved resources.</li>
      </ul>
      <div className="help-img1">
    <img src="/images/sponsor.png" alt="sponsor img" className="sponsor-img"/>
      </div>
    </div>
    <h2 className="headingg">Will you Virtually Adopt or Sponsor Us?</h2>

    <div className="parent-container">
    <div className="help-container1">
    <img src="/images/a1.png" alt="Placeholder" className="a1-image" />
      <h1 className="heading1">Kio</h1>
      <button className="btn1">Sponsor Kio</button>
      </div>
      <div  className="help-container1">
      <img src="/images/a2.png" alt="Placeholder" className="a2-image" />
      <h1 className="heading2">Saloni</h1>
      <button className="btn2">Sponsor Saloni</button>
      </div>
      <div  className="help-container1">
      <img src="/images/a3.png" alt="Placeholder" className="a3-image" />
      <h1 className="heading3">Mercy</h1>
      <button className="btn3">Sponsor Mercy</button>
      </div>
      <div  className="help-container1">
      <img src="/images/a4.png" alt="Placeholder" className="a4-image" />
      <h1 className="heading4">Hazel</h1>
      <button className="btn4">Sponsor Hazel</button>
      </div>

      <div className="help-container1">
    <img src="/images/a5.png" alt="Placeholder" className="a5-image" />
      <h1 className="heading5">Gowri</h1>
      <button className="btn5">Sponsor Gowri</button>
      </div>
      <div  className="help-container1">
      <img src="/images/a6.png" alt="Placeholder" className="a6-image" />
      <h1 className="heading6">Prince</h1>
      <button className="btn6">Sponsor Prince</button>
      </div>
      <div  className="help-container1">
      <img src="/images/a7.png" alt="Placeholder" className="a7-image" />
      <h1 className="heading7">Shanti</h1>
      <button className="btn7">Sponsor Shanti</button>
      </div>
      <div  className="help-container1">
      <img src="/images/a8.png" alt="Placeholder" className="a8-image" />
      <h1 className="heading8">Choti</h1>
      <button className="btn8">Sponsor Choti</button>
      </div>
    </div>

      <h1 className="headingg">Ways of Sponsoring</h1>
    <div className="help-container2">
      <div className="help-img">
        <img src="/images/ways.png" alt="helpp" className="helpimg"/>
      </div>
      <div className="help-text2">
      <h3>Sponsor for Yourself</h3>
      <p>Become the reason of a rescued animal’s comfort and happiness. Sponsor a dog for yourself.</p>
      <h3>Sponsor as a Gift</h3>
      <p>Give a loved one the gift of knowing that they made a helpless animal’s life better. It is because of your gift that an animal will live peacefully with us in our sanctuary.</p>
      <h3>Sponsor as a School/ Community Initiative</h3>
      <p>Take action and bring together resources to collectively improve an animal’s life by taking responsibility for their care and comfort with us.</p>
      </div>
    </div>
    <div className="headding">
      <h1>Any Questions?</h1>
      <p>Write to us at donation@awo.org and we’d be happy to walk you through your sponsorship journey.</p>
    </div>
   </div>
    );
  };
  
  export default Help;