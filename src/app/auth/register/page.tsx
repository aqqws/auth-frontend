'use client';

import styles from '@/components/styles/auth.module.css'
import React, {useState, FormEvent, ChangeEvent, useEffect} from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { Toaster, notify } from "@/components/scripts/sonner"
import { onLoadFetch } from "@/components/scripts/authFetch";

interface FormData {
    name: string;
    email: string;
    password: string;
}

const Register = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        password: '',
    });
    
    const checkEmail = (email: string): boolean => {
        const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailReg.test(email);
    }
    
    const checkLen = (password: string): boolean => {
        return password.length >= 8;
    }
    
    const submit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        
        if (!checkEmail(email)) {
            notify('error', 'Please enter a valid email');
            return;
        }
        
        if (!checkLen(password)) {
            notify('error', 'Password must be at least 8 characters');
            return;
        }
        
        console.log(formData.email, formData.name, formData.password);
        
        const response = await fetch('http://localhost:8080/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({
                email: formData.email,
                username: formData.name,
                password: formData.password
            }), 
        });
        if (response.ok) {
            notify('success', 'Successfully registered');
            window.location.href = 'http://localhost:3001/dashboard';
        } else if (response.status === 400) {
            notify('warning', 'Fill all required fields');
        } else if (response.status === 409) {
            notify('error','User already exists');
        }
    }
    
    const ChangeValue = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData(prevFormData => ({
            ...prevFormData,
            [name]: value
        }));
    }
    useEffect(() => {
        onLoadFetch();
    }, []);

    return (
        <section className='content flex h-full p-2 w-full relative'>
            <div className={`register__separator w-[50%] flex h-full max-md:hidden shrink`}>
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
                    <button className={'left-button sld-btn'}>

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
            <div className="registry ml-2 w-[50%] h-full max-md:w-full shrink-0 min-w-[50%] max-md:ml-0">

                <div
                    className={'right__side side flex justify-center items-center flex-col h-full w-full max-md:w-full'}>
                    <div className='side__container w-1/2 flex flex-col jusify-center content-center max-w-110'>
                        <div className={'info__block'}>
                            <div className={'company__name'}>
                                <div className="auth-text text-4xl">Travel Voyanix</div>
                                <div
                                    className={'company__desk text-[13px] mt-1 text-black font-light tracking-[3]'}>Explore
                                    More. Experience Life
                                </div>
                            </div>
                            <div className="login__method w-full justify-between">
                            <a href="/auth/register" className='px-4 py-2 text-black bg-white rounded-md w-[49%]  font-medium justify-center inline-flex h-12 text-sm items-center'>
                                    Sign Up
                                </a>
                                <a href="/auth/login" className='px-4 py-2 text-black bg-white rounded-md w-[49%]  active font-medium justify-center inline-flex h-12 text-sm items-center'>
                                    Log In
                                </a>
                            </div>
                            <div className="sign__up-info text-[35px] w-full text-right font-[450]">
                                Journey Begins
                            </div>
                            <div className="sign__up-bottom-text text-right undertext">
                                Log In with Open account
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
                        </div>
                        <form onSubmit={submit} className="person__form">
                            <div className="name__form">
                                <div className="person__name form__object relative">

                                    <Input
                                        type="text"
                                        name='name'
                                        onChange={ChangeValue}
                                        id='name'
                                        value={formData.name}

                                        className="person__name-input person__input"
                                        required
                                    />
                                    <div className={'input__label text-black'}>Username</div>
                                </div>
                            </div>
                            <div className="person__email form__object relative">

                                <Input
                                    type="text"
                                    name='email'
                                    id='email'
                                    value={formData.email}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                        ChangeValue(e);
                                        setEmail(e.target.value);
                                    }}

                                    className="person__email-input person__input"
                                    required
                                />
                                <div className={'input__label text-black'}>Email</div>
                            </div>

                            <div className="person__password form__object relative">
                                <Input
                                    type="password"
                                    name='password'
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                        ChangeValue(e);
                                        setPassword(e.target.value);
                                    }}
                                    id='password'
                                    value={formData.password}
                                    className="person__password-input person__input"
                                    required
                                />
                                <div className={'input__label text-black'}>Password</div>
                            </div>
                            <p className="underpassword__text h-[19.5] undertext">
                                <span className='block max-xl:hidden'>Must be at least 8 characters</span>
                            </p>
                            <div className="button__sign-up form__object">
                                <Button variant="submit" type='submit' className=" signup-button relative">Sign Up</Button>
                            </div>
                        </form>

                    </div>
                </div>
                <Toaster></Toaster>
            </div>
        </section>
    )
};

export default Register;