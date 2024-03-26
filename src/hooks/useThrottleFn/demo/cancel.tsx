import React, { useState } from 'react';
import { Button } from 'zheng-ui-react';
import { useThrottleFn } from 'zheng-ui-react/hooks/useThrottleFn';

export default () => {
  const [value, setValue] = useState(0);
  const { run, cancel } = useThrottleFn(() => {
    setValue(value + 1);
  }, 2000);

  return (
    <div>
      <p style={{ marginTop: 16 }}> Clicked count: {value} </p>
      <Button type="primary" onClick={run} style={{ marginRight: '20px' }}>
        Click Fast!
      </Button>
      <Button onClick={cancel}>Cancel</Button>
    </div>
  );
};
