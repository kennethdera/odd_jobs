import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Tasks from './containers/Tasks/Tasks';

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/:taskId?" element={<Tasks />} />
      </Routes>
    </Layout>
  );
};

export default App;
