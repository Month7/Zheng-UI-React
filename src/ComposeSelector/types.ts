import { Select } from 'antd';
import { ComponentProps } from 'react';

type TypeValue = number | string;

export type ComposeComponentItem = {
  label: string;
  type: TypeValue;
  component: React.FunctionComponent<{
    value: any;
    onChange: (v: any) => void;
  }>;
};

export type ComposeSelectorValue = {
  /** 当前 type */
  type?: TypeValue;
  /** 当前 type 对应的组件的 value */
  value?: any;
};

export interface ComposeSelectorProps {
  components: ComposeComponentItem[];
  value?: ComposeSelectorValue;
  /** @default 150px */
  width?: string;
  selectProps?: Omit<ComponentProps<typeof Select>, 'value' | 'onChange'>;
  onValueChange?: (value: ComposeSelectorValue) => void;
  onChange?: (value: ComposeSelectorValue) => void;
}
