import React from 'react';
import ProjectsList from '../ProjectsList';

const HomePage = () => {
  return (
    <div className={'home-page'}>
      <div className={'home-page-content'}>
        <button className='arrow-btn'>{'<'}</button>
        <div className={'content'}>
            <div className='content-header'>
              <span>Название категории</span>
              <button>Развернуть</button>
            </div>
            <ProjectsList/>
        </div>
        <button className='arrow-btn'>{'>'}</button>
      </div>
    </div>
  );
};

export default HomePage;
