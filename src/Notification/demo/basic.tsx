import React from 'react';
import { notifacation } from 'zheng-ui-react';

export default () => {
  return (
    <>
      <div onClick={() => notifacation.open({
        duration: 0,
        onClose: () => {
          console.log('==== close callback ====');
        },
        description: <div>123 456</div>,
        key: Math.random().toString(),
      })}>打开</div>
    </>
  )
}
