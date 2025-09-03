import HomeIcon from 'assets/icons/home.svg?react';
import RequestIcon from 'assets/icons/layers.svg?react';
import ProjectsIcon from 'assets/icons/windows.svg?react';
import ProfileIcon from 'assets/icons/profile-circle.svg?react';
import type { NAV_LINKS_TYPE } from 'components/SideBar/List/types';

export const NAV_LINKS: NAV_LINKS_TYPE[] = [
  {label: 'Главная', path: '/', icon: HomeIcon, isActive: true},
  {label: 'Заявки', path: '/requests', icon: RequestIcon, isActive: false},
  {label: 'Проекты', path: '/projects', icon: ProjectsIcon, isActive: false},
  {label: 'Профиль', path: '/profile', icon: ProfileIcon, isActive: false},
]
