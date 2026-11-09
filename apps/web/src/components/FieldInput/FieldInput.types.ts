import { InputProps } from 'antd';
import { Control, FieldPath, FieldValues } from 'react-hook-form';

export type TFieldInputProps<TFormValues extends FieldValues> = Omit<InputProps, 'name'> & {
  control: Control<TFormValues>;
  name: FieldPath<TFormValues>;
  label: string;
  password?: boolean;
};
