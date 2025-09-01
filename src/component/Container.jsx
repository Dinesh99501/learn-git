import React from 'react';

function Container({ className = '', children }) {
  return (
   <div className={`text-base my-auto mx-auto py-5 [--thread-content-margin:--spacing(4)] @[37rem]:[--thread-content-margin:--spacing(6)] @[72rem]:[--thread-content-margin:--spacing(16)] px-(--thread-content-margin) ${className}`}>
   </div>
     
  );
}

export default Container;
