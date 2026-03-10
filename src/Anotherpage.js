import React, { useState } from 'react';
import './Anotherpage.css';

const AnotherPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [amount, setAmount] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('creditCard')
    const [message, setMessage] = useState('');
  
    const handleSubmit = (e) => {
      e.preventDefault();
  
      console.log("Donation Submitted:", { name, email, amount, paymentMethod });
      
  
      setName('');
      setEmail('');
      setAmount('');
      setMessage('Thank you for your donation!');
  
    };
  
    return (        
        <div className="donation-form-container">
      <h2>Donate now</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Donation Amount:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Payment Method:</label>
          <div>
            <label>
              <input
                type="radio"
                value="creditCard"
                checked={paymentMethod === 'creditCard'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit Card
            </label>
            <label>
              <input
                type="radio"
                value="paypal"
                checked={paymentMethod === 'paypal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              PayPal
            </label>
            <label>
              <input
                type="radio"
                value="wallet&upi"
                checked={paymentMethod === 'Wallet & UPI'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Wallet & UPI
            </label>
          </div>
        </div>
        <div className="form-group">
          <label>Message (optional):</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}/>
        </div>
        <button className="buttonn"type="submit">Donate</button>
      </form>
      {message && <p className="thank-you-message">{message}</p>}
    </div>
  );
};

export default AnotherPage;