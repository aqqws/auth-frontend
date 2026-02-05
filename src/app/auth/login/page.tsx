'use client';

import styles from '@/components/styles/auth.module.css'
import React, { useEffect, useState, FormEvent, ChangeEvent } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { onLoadFetch } from "@/components/scripts/authFetch";
import { Toaster, notify } from "@/components/scripts/sonner"

interface FormData {
  login: string;
  password: string;
}
const Login = () => {
    const [formData, setFormData] = useState<FormData>({
      login: '',
      password: ''
    });
    const [email, setEmail] = useState<string>('');

      const USERNAME_REGEX = /^(?=[a-zA-Z0-9._]{3,30}$)(?!.*[_.]{2})[^_.].*[^_.]$/;
      const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      function validateLogin(email:string):boolean{
        return USERNAME_REGEX.test(email) || EMAIL_REGEX.test(email);
      }

    
    const passwordVisible = (e: ChangeEvent<HTMLInputElement>): void => {
      const passwordField = document.getElementById('password') as HTMLInputElement | null;
      const passwordCont = document.querySelector('.person__password');
      const passValue = e.target.value;
      
      if (passValue.length > 0) {
        passwordCont?.classList.remove('hidden');
      } else {
        passwordCont?.classList.add('hidden');
        if (passwordField) {
          passwordField.value = '';
        }
      }
    }
    
    const submit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      console.log(validateLogin(email));
      if (!validateLogin(email)) {
        notify('error', 'Invalid email');
        notify('warning', 'Invalid email');
        notify('success', 'Invalid email');
        return;
      }
      const response = await fetch('http://localhost:8080/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          email: formData.login,
          password: formData.password
        }),  
      });
      
      if (response.ok) {
        notify('success', 'Login successful!');
        window.location.href = 'dashboard'

      } else if (response.status === 401) {
        notify('error', 'Invalid credentials!');
      }
    }
    
    const ChangeValue = (e: ChangeEvent<HTMLInputElement>): void => {
      const { name, value } = e.target;
      setFormData(prevFormData => ({
        ...prevFormData,
        [name]: value
      }));
    };
    useEffect(() => {
      onLoadFetch();
    }, []);

    return (
    <section className={`content flex p-2 h-full w-full`}>
      <div className="registry mr-2 w-[40%] h-full max-md:w-full shrink-0 min-w-[40%] max-md:mr-0">
        <div className={`left__side items-center flex flex-col justify-center h-full w-full max-md:w-full`}>
          <div className='side__container w-6/10 flex flex-col jusify-center content-center max-w-110'>
            <div className="info__block">
              <div className="auth-text br-[15px]">SIGN IN</div>
              <div className="sign__up-info text-[35px]">
                Welcome
              </div>
              <div className="sign__up-bottom-text undertext">
                Enter your personal date to sign in your account, or connect Telegram or GitHub account to get started
              </div>
            </div>


            <form onSubmit={submit} className="person__form">
              <div className="person__email form__object relatvie">
                <Input
                  name='login'
                  id='login'
                  value={formData.login}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    ChangeValue(e);
                    passwordVisible(e);
                    setEmail(e.target.value);
                  }}
                  type="text"
                  className="relative auth-email person__input"
                  placeholder="Email \ Username"
                />
              </div>
              <div className={`${styles.person__password} person__password w-full mt-3 hidden transition-all`}>
                <Input
                  name='password'
                  id='password'
                  value={formData.password}
                  onChange={ChangeValue}
                  type="password"
                  className="transition-all auth-email w-full person-input"
                  placeholder="Password"
                />
              </div>
              <div className="button__sign-up form__object">
                <Button variant="submit" type='submit' className="signup-button">Log In</Button>
              </div>
              <div className="registry__method">
                <a href="http://localhost:8080/v1/auth/login/github" className="auth-method">
                  <img
                    src="https://static.vecteezy.com/system/resources/thumbnails/016/833/872/small_2x/github-logo-git-hub-icon-on-white-background-free-vector.jpg"
                    alt="GitLogo"
                    className="log__photo"
                  />
                </a>
                <a  href="http://localhost:8080/v1/auth/login/google" className="auth-method">
                  <img
                    src="https://static.vecteezy.com/system/resources/previews/022/613/027/large_2x/google-icon-logo-symbol-free-png.png"
                    alt="GoogleLogo"
                    className="log__photo"
                  />
                </a>
              </div>
            </form>
            <div className="login__method">
              <a href="/auth/register" className='px-4 py-2 rounded-md w-full font-medium justify-center inline-flex h-12 text-sm items-center'>
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </div>
      <Toaster />
      <div className={`${styles.register__separator} register__separator w-[60%] h-full max-md:hidden shrink`}>
      </div>
    </section>
    )
};

export default Login;