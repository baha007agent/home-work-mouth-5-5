import React from 'react';

export default React.memo(function ChildButton({ onClick, label }) {
  console.log('render Button');

  return (
    <div>
      <button onClick={onClick}>{label}</button>
    </div>
  );
});
