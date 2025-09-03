// libraries
import React from 'react';
// static
import logo from 'assets/images/logo.png';

const Header = () => {
  return (
    <div className='header'>
      <a href='/'><img className='logo-img' alt='Логотип' src={logo}/></a>
      <div className='lang-switch'>
        <button className='lang-btn'>KZ</button>
        <button className='lang-btn active'>RU</button>
      </div>
    </div>
  );
};

export default Header;
