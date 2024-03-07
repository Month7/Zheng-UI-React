import { Input } from 'antd';
import React from 'react';
import { ComposeSelector } from 'zheng-ui-react';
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
    component: (p: any) => <Input {...p} />,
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
  return <ComposeSelector components={components} />;
};
