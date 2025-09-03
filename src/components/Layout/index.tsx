// libraries
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
// components
import SideBar from 'components/SideBar';
// config
import { NAV_LINKS } from 'components/SideBar/List/config';

const Layout = () => {
  const location = useLocation();
  const current = NAV_LINKS.find((item) => item.path === location.pathname);

  return (
    <div className="layout">
      <SideBar/>
      <div className={'main-content'}>
        <div className={'header'}>
          {current?.label}
        </div>
        <Outlet/>
      </div>
    </div>
  );
};

export default Layout;
