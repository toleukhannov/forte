import React from 'react';
import logo from 'assets/images/logo.png';
import SideBarList from 'components/SideBar/List';


const SideBar = () => {
  return (
    <div className='sidebar-wrapper'>
      <div className={'sidebar-top'}>
        <img alt={'Логотип'} className={'logo-img'} src={logo}/>
        <button className={'burger-btn'}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      <SideBarList/>
    </div>
  );
};

export default SideBar;
