import React from 'react';
import header from './components/header';
import footer from './components/footer';
import about from './components/about';
import blog from './components/blog';

function App() {
  return (
    <div>
      {header()}
      {about()}
      {blog()}
      {footer()}
    </div>
  );
}
export default App;