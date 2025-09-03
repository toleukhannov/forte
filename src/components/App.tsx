// libraries
import { type FC } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// components
import AuthPage from 'components/AuthPage';
import HomePage from 'components/HomePage';
import Layout from 'components/Layout';
import RequestsPage from './RequestsPage';
import RequestPage from './RequestPage';

const App: FC = () => {

  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/login'} element={<AuthPage />}/>
        <Route element={<Layout/>}>
          <Route path={'/'} element={<HomePage/>}/>
          <Route path={'/requests'} element={<RequestsPage/>}/>
          <Route path={'/requests/:id'} element={<RequestPage/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
