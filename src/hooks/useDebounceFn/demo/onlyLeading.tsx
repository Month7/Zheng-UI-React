import React, { useState } from 'react';
import { Button } from 'zheng-ui-react';
import { useDebounceFn } from 'zheng-ui-react/hooks/useDebounceFn';

export default () => {
  const [value, setValue] = useState(0);
  const { run } = useDebounceFn(
    () => {
      setValue(value + 1);
    },
    1000,
    {
      leading: true,
      trailing: false,
    },
  );

  return (
    <div>
      <p style={{ marginTop: 16 }}> Clicked count: {value} </p>
      <Button type="primary" onClick={run}>
        Click Fast!
      </Button>
    </div>
  );
};
