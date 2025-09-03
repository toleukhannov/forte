// libraries
import React from 'react';
// components
import InputControl from 'components/shared/InputControl';
import Button from 'components/shared/Button';
import Header from 'components/Header';
// config
import { AUTHORIZATION_FIELDS } from 'components/AuthPage/config';

const AuthPage = () => {
  return (
    <>
      <Header />
      <div className='auth-page-wrapper'>
        <div className='form-wrapper'>
          <div className='title-wrapper'>
            <p className='title title-accent'>Авторизация</p>
            <p className='title'>Добро пожаловать!</p>
          </div>
          <form>
            {AUTHORIZATION_FIELDS.map(field => (
              <InputControl
                key={field.name}
                type={field.type}
                placeholder={field.placeholder}
                name={field.name}
                label={field.label}
                required={field.required}
              />
            ))}
            <div className={'auth-extras'}>
              <div className={'remember-wrap'}>
                <input id={'checkbox'} type={'checkbox'}/>
                <label htmlFor={'checkbox'}>Запомнить меня</label>
              </div>
              <a href='#' className={'forgot-link'}>Восстановить пароль</a>
            </div>
            <div className={'btn-wrap'}>
              <Button>Вход</Button>
            </div>

          </form>
        </div>
      </div>
    </>
  );
};

export default AuthPage;
