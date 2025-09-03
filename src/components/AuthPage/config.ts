import type { InputControlProps } from 'components/shared/InputControl/types';

export const AUTHORIZATION_FIELDS: InputControlProps[] = [
  {name: 'login', type: 'email', placeholder: 'Логин', label: 'Логин', required: true},
  {name: 'password', type: 'password', placeholder: 'Введите пароль', label: 'Пароль', required: true},
]
