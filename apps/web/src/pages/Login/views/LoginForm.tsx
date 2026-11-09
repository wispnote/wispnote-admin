import { Alert, Button } from 'antd';
import { Control } from 'react-hook-form';

import FieldInput from 'components/FieldInput';

import { TErrorResponse } from 'types/common';

import { TLoginFormValues } from '../Login.types';

type TLoginFormProps = {
  control: Control<TLoginFormValues>;
  onSubmit: () => void;
  isPending: boolean;
  error: TErrorResponse | null;
};

const ALERT_STYLE = { marginBottom: 16 };

function LoginForm({ control, onSubmit, isPending, error }: TLoginFormProps) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldInput
        control={control}
        name="email"
        label="Email"
        type="email"
        autoComplete="username"
      />
      <FieldInput
        control={control}
        name="password"
        label="Password"
        password
        autoComplete="current-password"
      />
      {error && <Alert type="error" showIcon message={error.errorMessage} style={ALERT_STYLE} />}
      <Button type="primary" size="large" htmlType="submit" loading={isPending} block>
        Sign in
      </Button>
    </form>
  );
}

export default LoginForm;
