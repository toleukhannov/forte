// libraries
import React from 'react';
import { createRoot } from 'react-dom/client';
// components
import App from 'components/App';
import { ChakraProvider } from "@chakra-ui/react";
// styles
import 'styles/index.scss';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ChakraProvider>
      <App />
    </ChakraProvider>
  </React.StrictMode>,
);
