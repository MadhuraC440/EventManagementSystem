import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      
      bottom: 0,
      width: '100%',
      backgroundColor: '#000', 
      color: '#fff', 
      textAlign: 'center',
      padding: '0px 0',
      fontSize: '14px',
    }}>
      
      <p>Contact us: <a href="mailto:company@gmail.com" style={{ color: '#fff', textDecoration: 'none' }}>company@gmail.com</a><br/>To subscribe to our email Please enter your email here</p>
      <form>
      <label>
        Email:<input name="email" type="email" placeholder="Enter email"/></label>
        <button type="submit">Subscribe</button>
      </form>
      <p>© 2025 Company. All rights reserved.</p>
      <p>Trademark &amp; Copyright</p>
    </footer>
  );
};

export default Footer;
