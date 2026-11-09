import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLocation, useNavigate } from 'react-router-dom';

import { useLogin } from 'api/auth';

import routes from 'router/routes';

import { LOGIN_DEFAULT_VALUES, loginSchema } from './Login.constants';
import { TLoginFormValues, TLoginLocationState } from './Login.types';

export function useLoginForm() {
  const navigate = useNavigate();
  const { state } = useLocation() as { state: TLoginLocationState | null };

  const { control, handleSubmit } = useForm<TLoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: LOGIN_DEFAULT_VALUES,
  });

  const { login, isPending, error } = useLogin({
    onSuccess: () => navigate(state?.redirectTo ?? routes.overview.path, { replace: true }),
  });

  const submit = handleSubmit((values) => login(values));

  return {
    control,
    submit,
    isPending,
    error,
  };
}
