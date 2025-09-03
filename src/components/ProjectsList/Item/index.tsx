// libraries
import React from 'react';
import { Link } from 'react-router-dom';

interface ProjectsListItemProps {
  id: number;
  title: string;
}

const ProjectsListItem = ({id, title}: ProjectsListItemProps) => {
  return (
    <Link className="project-wrapper" to={`/projects/${id}`}>
      <span>{title}</span>
    </Link>
  );
};

export default ProjectsListItem;
