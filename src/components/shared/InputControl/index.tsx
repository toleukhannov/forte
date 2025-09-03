import React, { type FC } from 'react';
import type { InputControlProps } from 'components/shared/InputControl/types';

const InputControl: FC<InputControlProps> = ({label, placeholder, name, type, required}: InputControlProps)=> {
  return (
    <div className="input-wrapper">
      <label className='input-label' htmlFor={name}>{label}</label>
      <input className='input-field' type={type} id={name} name={name} placeholder={placeholder} required={required} />
    </div>
  );
};

export default InputControl;
