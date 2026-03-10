import React,  { useState } from 'react';
import './contact.css';

   

const Contact = () => {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});
  
    const validate = () => {
      const newErrors = {};
      if (!name) newErrors.name = 'Name is required';
      if (!email) newErrors.email = 'Email is required';
      if (!message) newErrors.message = 'Message is required';
      return newErrors;
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validate();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      // Handle successful form submission (e.g., send data to server)
      console.log({ name, email, message });
      // Reset form
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    };
    



  return (
    <div>
    <img src="/images/contact.png" alt="contact" className="contact-img" />

    <div className="contact-container">
        <div className="contact-image">
            <img src="/images/c1.png" alt="contact1" className="c1"/>
        </div>
        <div className="contact-text">
            <h1>Get in touch?</h1>
            <p>In case of any query or doubt, kindly call AWO Welfare Trust. We’d also be happy to have you at our shelter to meet and spend time with our amazing rescued dogs.</p>
            <img src="/images/getintouch.png" alt="contact2" className="c2"/>
        </div>
        </div>   
        <div className="paragraph">
        <p>*Rescue operations are dependent on the availability of the space at the shelter, rescue staff and ambulance. We request the reporters to be patient.</p>
        </div>

        <div className="msg">
      <h2>Leave a Message</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name *
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div>
          <label>
            Email *
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div>
          <label>
            Message *
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>
          {errors.message && <p className="error">{errors.message}</p>}
        </div>
        <button type="submit"className="btn10">Submit</button>
      </form>
    </div>
    </div>
  );
};
export default Contact;
