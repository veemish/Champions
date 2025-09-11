import { useState } from 'react';

const Input = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  required = false,
  error,
  icon: Icon
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="input-group">
      <div className={`input-wrapper ${focused ? 'focused' : ''} ${error ? 'error' : ''}`}>
        {Icon && <Icon className="input-icon" />}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="input-field"
        />
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default Input;