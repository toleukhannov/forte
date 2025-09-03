// libraries
import React from 'react';
// components
import ProjectsListItem from 'components/ProjectsList/Item';
// config
import { PROJECTS } from 'components/ProjectsList/config';

const ProjectsList = () => {
  return (
    <div className={'projects-list'}>
      {PROJECTS.map((project) => (
        <ProjectsListItem
          key={project.id}
          id={project.id}
          title={project.title}
        />
      ))}
    </div>
  );
};

export default ProjectsList;
