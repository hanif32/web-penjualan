'use client';

import { useState } from 'react';

type SwitchProps = {
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
};

export function Switch({ defaultChecked = false, onChange }: SwitchProps) {
  const [checked, setChecked] = useState(defaultChecked);

  const toggle = () => {
    setChecked(!checked);
    if (onChange) onChange(!checked);
  };

  return (
    <button
      onClick={toggle}
      className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
        checked ? 'bg-white justify-end' : 'bg-gray-700 justify-start'
      }`}
      aria-pressed={checked}
    >
      <div
        className={`w-4 h-4 rounded-full transition-transform duration-300 ${
          checked ? 'bg-black' : 'bg-white'
        }`}
      />
    </button>
  );
}
