import { Radio } from 'antd';
import React, { useState } from 'react';
import { ComposeSelector } from 'zheng-ui-react';
import { InputX } from 'zheng-ui-react/demo/InputX';
import { ComposeSelectorValue } from '../types';
import Cascader from './Casader';
import Selector from './Selector';
import Selector2 from './Selector2';

enum ComponentType {
  CascaderComponent = 1,
  SelectorComponent = 2,
  InputComponent = 3,
  SelectorComponent2 = 4,
}

const components = [
  {
    label: 'Cascader',
    type: ComponentType.CascaderComponent,
    component: (p: any) => <Cascader {...p} />,
  },
  {
    label: 'Input',
    type: ComponentType.InputComponent,
    component: (p: any) => {
      return <InputX {...p} />;
    },
  },
  {
    label: 'Select',
    type: ComponentType.SelectorComponent,
    component: (p: any) => <Selector {...p} />,
  },
  {
    label: 'Select2',
    type: ComponentType.SelectorComponent2,
    component: (p: any) => <Selector2 {...p} />,
  },
];

export default () => {
  const [value, setValue] = useState<ComposeSelectorValue>({
    type: ComponentType.CascaderComponent,
    value: undefined,
  });
  return (
    <>
      <div style={{ marginBottom: '20px' }}>
        <Radio.Group
          onChange={(e) => setValue({ type: e.target.value })}
          value={value?.type}
        >
          {components.map((_) => {
            return (
              <Radio key={_.type} value={_.type}>
                {_.label}
              </Radio>
            );
          })}
        </Radio.Group>
      </div>
      <ComposeSelector
        components={components}
        value={value}
        onValueChange={(v) => {
          setValue(v);
          console.log('v', v);
        }}
      />
    </>
  );
};
