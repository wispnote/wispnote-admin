import { Card, Typography } from 'antd';

import { useLoginForm } from './Login.hooks';
import LoginForm from './views/LoginForm';

const PAGE_STYLE = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#f5f5f5',
};
const CARD_STYLE = { width: 400 };
const TITLE_STYLE = { marginBottom: 24, textAlign: 'center' as const };

function Login() {
  const { control, submit, isPending, error } = useLoginForm();

  return (
    <div style={PAGE_STYLE}>
      <Card style={CARD_STYLE}>
        <Typography.Title level={3} style={TITLE_STYLE}>
          WispNote Admin
        </Typography.Title>
        <LoginForm control={control} onSubmit={submit} isPending={isPending} error={error} />
      </Card>
    </div>
  );
}

export default Login;
