import React from 'react';

const StateRibbon = ({ state, label, className = '' }) => {
  // state can be: available, allocated, maintenance, blocked, inactive
  const stateClass = `state-${state.toLowerCase()}`;
  
  return (
    <div className={`state-ribbon ${stateClass} ${className}`}>
      <div className="state-dot"></div>
      <span>{label}</span>
    </div>
  );
};

export default StateRibbon;
