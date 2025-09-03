import React from 'react';
// components
import SideBarListItem from 'components/SideBar/List/Item';
import { NAV_LINKS } from 'components/SideBar/List/config';

const SideBarList = () => {
  return (
    <nav className={'nav-bar'}>
      {NAV_LINKS.map((link) => (
        <SideBarListItem
          key={link.label}
          label= {link.label}
          path={link.path}
          icon={link.icon}
          isActive={link.isActive}
        />
      ))}
    </nav>
  );
};

export default SideBarList;
