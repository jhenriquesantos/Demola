import React from 'react';
import PropTypes from 'prop-types'; // Import PropTypes

import classes from './Button.module.css';

const Button = (props) => {
  return (
    <button
      type={props.type || 'button'}
      className={`${classes.button} ${props.className}`}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  );
};

// Define propTypes for your component
Button.propTypes = {
  type: PropTypes.string, // type should be a string
  className: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  children: PropTypes.node, // children can be any React node
};

export default Button;
