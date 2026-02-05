'use client';

import styles from '@/components/styles/auth.module.css'
import {useState, FormEvent, ChangeEvent, useEffect} from 'react';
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
        
        const response = await fetch('http://localhost:8080/v1/auth/register', {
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
            window.location.href = 'dashboard';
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
            <div className={`register__separator w-[60%] h-full max-md:hidden shrink`}>
            </div>
            <div className="registry ml-2 w-[40%] h-full max-md:w-full shrink-0 min-w-[40%] max-md:ml-0">
                <div className={'right__side side flex justify-center items-center flex-col h-full w-full max-md:w-full'}>
                    <div className='side__container w-6/10 flex flex-col jusify-center content-center max-w-110'>
                        <div className={'info__block'}>
                            <div className="auth-text br-[15px]">SIGN UP</div>
                            <div className="sign__up-info text-[30px]">
                                Welcome!
                            </div>
                            <div className="sign__up-bottom-text undertext">
                                Enter your personal date to create your account
                            </div>
                            <div className="reg-variant w-full mt-6.25 text-[15px] max-md:text-[14px] max-xl:text-[13px] ">
                                <a href='http://localhost:8080/v1/auth/login/github' className="reg-variant-container google-variant">
                                    <img src="https://static.vecteezy.com/system/resources/previews/022/613/027/large_2x/google-icon-logo-symbol-free-png.png" alt="GoogleImg" className="google-method-img method-img" />
                                    Continue with Google
                                </a>
                                <a href='http://localhost:8080/v1/auth/login/google' className="reg-variant-container github-variant">
                                    <img src="https://static.vecteezy.com/system/resources/thumbnails/016/833/872/small_2x/github-logo-git-hub-icon-on-white-background-free-vector.jpg" alt="GitImg" className="git-method-img method-img" />
                                    Continue with GitHub
                                </a>
                            </div>
                            <div className="separator">
                                <div className="separator__line"></div>
                                <div className="separator__text">or</div>
                                <div className="separator__line"></div>
                            </div>
                        </div>
                        <form onSubmit={submit} className="person__form">
                            <div className="name__form">
                                <div className="person__name form__object relative">
                                    <label htmlFor="name" className="person__name-label person__label">Username</label>
                                    <Input
                                        type="text"
                                        name='name'
                                        onChange={ChangeValue}
                                        id='name'
                                        value={formData.name}
                                        placeholder="John"
                                        className="person__name-input person__input"
                                    />
                                </div>
                            </div>
                            <div className="person__email form__object relative">
                                <label htmlFor="email" className="person__email-label person__label">Email</label>
                                <Input
                                    type="text"
                                    name='email'
                                    id='email'
                                    value={formData.email}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                        ChangeValue(e);
                                        setEmail(e.target.value);
                                    }}
                                    placeholder="lepis@gmail.com"
                                    className="person__email-input person__input"
                                />
                            </div>

                            <div className="person__password form__object relative">
                                <label htmlFor="password" className="person__password-label person__label">Password</label>
                                <Input
                                    type="password"
                                    name='password'
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                        ChangeValue(e);
                                        setPassword(e.target.value);
                                    }}
                                    id='password'
                                    value={formData.password}
                                    placeholder="Enter your password"
                                    className="person__password-input person__input"
                                />
                            </div>
                            <p className="underpassword__text h-[19.5] undertext">
                                <span className='block max-xl:hidden'>Must be at least 8 characters</span>
                            </p>
                            <div className="button__sign-up form__object">
                                <Button variant="submit" type='submit' className="signup-button relative">Sign Up</Button>
                            </div>
                        </form>
                        <div className="login__method">
                            <a href="/auth/login" className='px-4 py-2 rounded-md w-full font-medium justify-center inline-flex h-12 text-sm items-center'>Log In</a>
                        </div>
                    </div>
                </div>
                <Toaster></Toaster>
            </div>
        </section>
    )
};

export default Register;