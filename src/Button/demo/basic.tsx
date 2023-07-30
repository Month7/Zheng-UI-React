import React from 'react';
import { Button } from 'zheng-ui-react';

export default () => {
  return (
    <>
      <div style={{ display: 'flex'}}>
        <Button type='default'>Default</Button>
        <Button type='primary'>Primary</Button>
        <Button type='danger'>Danger</Button>
        <Button type='warning'>warning</Button>
      </div>
      <div style={{display: 'flex', alignItems: 'center'}}>
        <Button size='md'>md</Button>
        <Button size='sm'>sm</Button>
      </div>
    </>
  )
}
