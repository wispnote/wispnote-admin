import * as yup from 'yup';

import { TLoginFormValues } from './Login.types';

export const LOGIN_DEFAULT_VALUES: TLoginFormValues = {
  email: '',
  password: '',
};

export const loginSchema = yup.object({
  email: yup.string().required('Email is required.').email('Email is not valid.'),
  password: yup.string().required('Password is required.'),
});
