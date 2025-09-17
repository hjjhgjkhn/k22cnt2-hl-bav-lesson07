import React from 'react';
import BavUseState from './components/BavUseState';
import BavListStudent from './components/BavListStudent';

export default function BavAppFull() {
  return (
    <div className='container border'>
      <h1>React Hook - Demo [Bùi Anh Vương]</h1>
      <hr />

      
      <BavUseState />

      <hr />

      
      <BavListStudent />
    </div>
  )
}
