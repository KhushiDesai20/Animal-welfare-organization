import React, { useState } from 'react';
import './whatwedo.css';


const Whatwedo = () => {

  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (reviewText.trim()) {
      const newReview = { text: reviewText, rating: rating, id: Date.now() };
      setReviews([...reviews, newReview]);
      setReviewText('');
      setRating(1);
    }
  };

  const handleClick = () => {
    // Replace this with the appropriate URI scheme for your calling app
    const callingAppUrl = 'https://voice.google.com/u/0/about'; // Example for Skype
    window.open(callingAppUrl);
};


  return (
    <div>
    <img src="/images/Whatwedo.png" alt="whatwedo" className="whatwedoo" />
    
    <h2 className='heading'>How we help</h2>
    <div className="container1">
      <div className="box">
      <img src="/images/d1.png" alt="Logo 1" className="l1" />
      <p>Sympathy with the animal to be rescued is the main driving force behind all that we do. We have tried to imbibe the values of kindness even in our rescue process and practices. One example of this is that we do not use a net to catch animals. As far as possible, we try to avoid tools and approach the suffering animal with love and gentleness.</p>
      </div>
      <div className="box">
      <img src="/images/d2.png" alt="Logo 2" className="l1" />
      <p>Medical treatment is one of the most important areas where animals need our help. We cannot share the animal’s pain or feel the distress she is feeling, but we try our best to reduce her suffering as far as possible. Our treatment protocols are designed with only one purpose in mind: giving every fighting chance to the struggling animal so her precious life is saved, even if that looks difficult at the time of rescue.</p>
      </div>
      <div className="box">
      <img src="/images/d3.png" alt="Logo 3" className="l1" />
      <p>It takes time and patience to win the trust of the gentle beings we pick for rescue from the streets. The abuse, neglect and indifference they have endured on the streets make Rehabilitation a long and ongoing process. All recovered dogs who are healthy to survive on their own are released back to their original locations .</p>
      </div>
      <div className="box">
      <img src="/images/d4.png" alt="Logo 4" className="l1" />
      <p>All animals deserve to spend their life peacefully and undisrupted in their own locality. An animal rescue shelter may appear safe, comfortable and convenient for healthy animals but in reality, shelters are hotspots for several life-threatening and contagious infections brought in by different animals rescued for so many different issues.</p>
      </div>
    </div>
    <img src="/images/callnow.png" alt="callnow" className="call-img" />
      <div className="overlay-text1">097730-97830</div>
      <button className="overlay-button1" onClick={handleClick} >Call Now!</button>

      <div className="container11">
    <div className="image11">
      <img src="/images/dr.png" alt="About" />
    </div>
      <div className="text11">
        <h2>Spay/Neuter & Vaccinate</h2>
        <p>AWO spays/neuters and vaccinates against rabies, all the dogs we rescue. Spaying/neutering helps in avoiding human-animal conflict arising due to rabies and overpopulation. Humans tend to be more sympathetic and caring towards spayed/ neutered animals in the absence of the fear of overpopulation. Once a mother is free from the incessant cycles of pregnancy, her own health begins to improve. Puppies that don’t come to this world already escape cruel death on streets due to starvation, accidents and diseases.</p>
      </div>
      </div>

      <div>
      <h2 className="name">User Reviews</h2>
      <form className="formtap" onSubmit={handleSubmit}>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Write your review..."
          required
        />
        <div>
          <label>Rating:</label>
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
            <option value={1}>1 Star</option>
            <option value={2}>2 Stars</option>
            <option value={3}>3 Stars</option>
            <option value={4}>4 Stars</option>
            <option value={5}>5 Stars</option>
          </select>
        </div>
        <button type="submit" className="btn11">Submit Review</button>
      </form>

      <div>
        <h3 className="heading3">All Reviews</h3>
        {reviews.length === 0 ? (
          <p className="para1">No reviews yet.</p>
        ) : (
          reviews.map((review) => (
            <div className="view" key={review.id}>
              <p><strong>Rating: {review.rating} Stars</strong></p>
              <p>{review.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
    </div>
    
  )
};

export default Whatwedo;
