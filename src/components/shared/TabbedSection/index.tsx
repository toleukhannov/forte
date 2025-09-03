import React from "react";
import { Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import { Link } from 'react-router-dom';

type RequestType = {
  id: number;
  text: string;
  author: string;
  status: "approved" | "deleted" | "new";
};

type DataType = {
  id: number;
  title: string;
  requests: RequestType[];
};

interface TabbedSectionProps {
  tabs: DataType[];
}

const TabbedSection: React.FC<TabbedSectionProps> = ({ tabs }) => {
  return (
    <Tabs>
      <TabList>
        {tabs.map((tab) => (
          <Tab
            key={tab.id}
            className="tab"
          >
            {tab.title}
          </Tab>
        ))}
      </TabList>
      <TabPanels>
        {tabs.map((tab) => (
          <TabPanel key={tab.id}>
            {tab.requests.length > 0 ? (
              <ul className='tab-panel-list'>
                {tab.requests.map((req) => (
                  <Link to={`${req.id}`} className='tab-panel-item' key={req.id}>
                    <span className='item-id'>#{req.id}</span>
                    <span>{req.author}</span>
                    <span>{req.text}</span>
                  </Link>
                ))}
              </ul>
            ) : (
              <p>Нет заявок</p>
            )}
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  );
};

export default TabbedSection;
