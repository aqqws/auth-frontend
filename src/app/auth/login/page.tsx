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
    async function changePass(): Promise<void> {
      await fetch('http://localhost:8080/user/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({

        }),
      });
    }
    const submit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      console.log(validateLogin(email));
      if (!validateLogin(email)) {
        notify('error', 'Invalid email');
        notify('success', 'Success Login');

        return;
      }
      const response = await fetch('http://localhost:8080/api/auth/login', {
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
        window.location.href = 'http://localhost:3001/dashboard'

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
      <div className="registry mr-2 w-[40%] h-full max-md:w-full shrink-0 min-w-[50%] max-md:mr-0">
        <div className={`left__side items-center flex flex-col justify-center h-full w-full max-md:w-full`}>
          <div className='side__container w-1/2 flex flex-col jusify-center content-center max-w-110'>
            <div className="info__block">
              <div className={'company__name'}>
                <div className="auth-text text-4xl">Travel Voyanix</div>
                <div className={'company__desk text-[13px] mt-1 text-black font-light tracking-[3]'}>Explore More. Experience Life</div>
              </div>

              <div className="login__method w-full justify-between">
                <a href="/auth/register" className='px-4 py-2 text-black bg-white rounded-md w-[49%] active font-medium justify-center inline-flex h-12 text-sm items-center'>
                  Sign Up
                </a>
                <a href="/auth/login" className='px-4 py-2 text-black bg-white rounded-md w-[49%]  font-medium justify-center inline-flex h-12 text-sm items-center'>
                  Log In
                </a>
              </div>
              <div className="sign__up-info text-[35px] w-full text-left font-[450]">
                Journey Begins
              </div>
              <div className="sign__up-bottom-text text-left undertext">
                Log In with Open account
              </div>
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
            <div className="separator">
              <div className="separator__line"></div>
              <div className="separator__text text-black">or</div>
              <div className="separator__line"></div>
            </div>
            <form onSubmit={submit} className="person__form">
              <div className="person__email relative w-full flex shrink-0 relatvie">
                <Input
                  name='login'
                  id='login'
                  value={formData.login}
                  required
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    ChangeValue(e);
                    setEmail(e.target.value);
                  }}
                  type="text"
                  className="relative auth-email w-full person-input"
                />
                <div className={'input__label text-black'}>Email / Username</div>
              </div>

              <div className={` person__password relative w-full mt-5 transition-all`}>

                <Input

                  name='password'
                  id='password'
                  value={formData.password}
                  onChange={ChangeValue}
                  type="password"
                  required
                  className="transition-all auth-email w-full person-input"

                />
                <div className={'input__label text-black'}>Password</div>
              </div>
              <div className={'password-wrapper'}>
                <button onClick={changePass}></button>
              </div>
              <div className="button__sign-up form__object">
                <Button variant="submit" type='submit' className="mt-5 signup-button">Log In</Button>
              </div>

            </form>

          </div>
        </div>
      </div>
      <Toaster />
      <div className={`${styles.register__separator} register__separator flex relative w-[50%] h-full max-md:hidden shrink`}>
        <div className="card max-xl:hidden absolute">
          <div className="heart-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                 viewBox="0 0 16 16">
              <path
                    d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
            </svg>
          </div>

          <h1>Wander, Explore, Experience.</h1>
          <p>Discover new places, embrace adventures, & create unforgettable travel memories worldwide.</p>

          <div className="arrow-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                 viewBox="0 0 16 16">
              <path
                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
            </svg>
          </div>
        </div>
        <div className={'separator__slider'}>
          <button id={'right-button'} className={'left-button sld-btn'}>

          </button>
          <button className={'right-button sld-btn'}>

          </button>
        </div>
        <div className={'photo__news'}>
          <div className={'news__text text-xl xl:text-2xl leading-8'}>
            Escape the Ordinary, <br></br>
            Embrace the Journey!
          </div>
          <button className={'news__button text-[10px] xl:text-[12px]'}>Experience the world your way!
          </button>
        </div>
      </div>
    </section>
    )
};

export default Login;