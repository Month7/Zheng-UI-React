import React from 'react';
import { Button, notification } from 'zheng-ui-react';

export default () => {
  return (
    <>
      <h4>基础 Notification</h4>

      <Button
        type="primary"
        onClick={() =>
          notification.open({
            onClose: () => {
              console.log('==== close callback ====');
            },
            description: (
              <div>
                <h3 style={{ marginBottom: '5px' }}>Title</h3>
                <div>notification 默认 5s 后自动关闭</div>
              </div>
            ),
            key: Math.random().toString(),
          })
        }
      >
        Click
      </Button>
      <h4>不会自动关闭的 notification </h4>
      <Button
        type="primary"
        onClick={() =>
          notification.open({
            duration: 0,
            onClose: () => {
              console.log('==== close callback ====');
            },
            description: (
              <div>
                <h3 style={{ marginBottom: '5px' }}>Title</h3>
                <div>Content</div>
              </div>
            ),
            key: Math.random().toString(),
          })
        }
      >
        0 duration
      </Button>
    </>
  );
};
