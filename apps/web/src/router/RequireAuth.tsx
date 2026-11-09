import { ReactNode } from 'react';
import { Button, Result, Spin } from 'antd';
import { Navigate, useLocation } from 'react-router-dom';

import { useGetMe } from 'api/auth';

import routes from './routes';

type TRequireAuthProps = {
  children: ReactNode;
};

function RequireAuth({ children }: TRequireAuthProps) {
  const { admin, isLoading, error, refetch } = useGetMe();
  const location = useLocation();

  function handleRetry() {
    refetch();
  }

  if (isLoading) {
    return <Spin fullscreen />;
  }

  if (error && !admin && error.status !== 401) {
    return (
      <Result
        status="error"
        title="The admin API is unreachable"
        subTitle={error.errorMessage}
        extra={
          <Button type="primary" onClick={handleRetry}>
            Retry
          </Button>
        }
      />
    );
  }

  if (!admin) {
    return (
      <Navigate
        to={routes.login.path}
        replace
        state={{ redirectTo: location.pathname + location.search }}
      />
    );
  }

  return children;
}

export default RequireAuth;
