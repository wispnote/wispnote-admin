import { useNavigate } from 'react-router-dom';

import { useGetMe, useLogout } from 'api/auth';

import routes from 'router/routes';

export function useDashboardLayout() {
  const navigate = useNavigate();
  const { admin } = useGetMe();
  const { logout } = useLogout({
    onSuccess: () => navigate(routes.login.path, { replace: true }),
  });

  function handleLogout() {
    logout();
  }

  return {
    email: admin?.email ?? '',
    handleLogout,
  };
}
