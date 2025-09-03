import React from 'react';
import { useParams } from 'react-router-dom';

const RequestPage = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className={'request-page-wrapper'}>
      <div className='request-title'>Запрос #{id}</div>
      <textarea readOnly={true} value={"Text"} className="request-text"/>
      <div className='btns-wrapper'>
        <button className='delete-btn'>Удалить</button>
        <button className='approve-btn'>Принять</button>
      </div>
    </div>
  );
};

export default RequestPage;
