import React from 'react';
import TabbedSection from 'components/shared/TabbedSection';
import { TAB_DATA } from 'components/RequestsPage/config';

const RequestsPage = () => {
  return (
    <div className='requests-page-wrapper'>
      <TabbedSection tabs={TAB_DATA} />
    </div>
  );
};

export default RequestsPage;
