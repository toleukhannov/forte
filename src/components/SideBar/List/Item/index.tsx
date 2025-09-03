import React from 'react';
import { Link } from 'react-router-dom';
import type { NAV_LINKS_TYPE } from '../types';

const SideBarListItem = ({label, path, icon: Icon, isActive}: NAV_LINKS_TYPE) => {
  return (
    <Link
      key={label}
      to={path}
       className={`nav-item ${isActive && 'active'}`}
    >
      <Icon className="nav-icon" />
      <span>{label}</span>
    </Link>
  );
};

export default SideBarListItem;
