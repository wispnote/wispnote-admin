import { Input, Typography } from 'antd';
import {
  Controller,
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
} from 'react-hook-form';

import { TFieldInputProps } from './FieldInput.types';

const FIELD_STYLE = { display: 'flex', flexDirection: 'column' as const, gap: 6, marginBottom: 16 };

type TRenderFieldArgs<TFormValues extends FieldValues> = {
  field: ControllerRenderProps<TFormValues, FieldPath<TFormValues>>;
  fieldState: ControllerFieldState;
};

function FieldInput<TFormValues extends FieldValues>({
  control,
  name,
  label,
  password,
  ...inputProps
}: TFieldInputProps<TFormValues>) {
  const Component = password ? Input.Password : Input;

  function renderField({ field, fieldState }: TRenderFieldArgs<TFormValues>) {
    return (
      <div style={FIELD_STYLE}>
        <Typography.Text>{label}</Typography.Text>
        <Component
          {...inputProps}
          {...field}
          id={name}
          size="large"
          status={fieldState.error && 'error'}
        />
        {fieldState.error && (
          <Typography.Text type="danger">{fieldState.error.message}</Typography.Text>
        )}
      </div>
    );
  }

  return <Controller control={control} name={name} render={renderField} />;
}

export default FieldInput;
