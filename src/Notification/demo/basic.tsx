import React from 'react';
import { Notification, notifacation, Button } from 'zheng-ui-react';

export default () => {
  return (
    <>
      <div onClick={() => notifacation.open({
        // duration: 3000,
        onClose: () => {
          console.log('==== close callback ====');
        },
        description: <div>123 456</div>
      })}>打开</div>
    </>
  )
}
