import React, { useState } from 'react';

interface IProps {
  labelOn: string;
}

export default function CheckboxWithLabel(props: IProps) {
  const { labelOn } = props;
  const [isChecked, setIsChecked] = useState(false);

  const onChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <label>
      <input type="checkbox" checked={isChecked} onChange={onChange} />
      {labelOn}
    </label>
  );
}
