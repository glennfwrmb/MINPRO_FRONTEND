'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';

import { axiosInstance } from '@/lib/axios-instance.lib';
import { useAuthStore } from '@/store/useAuthStore';

type LoginFormData = {
  email: string;
  password: string;
};

type FieldErrors = Partial<Record<keyof LoginFormData, string>>;

type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    role: 'CUSTOMER' | 'EO';
    username: string;
    email: string;
  };
};

export default function Login() {
  const router = useRouter();
  const queryClient = useQueryClient();

  // ZUSTAND AUTH STORE
  const setAuth = useAuthStore((state) => state.setAuth);

  // FORM DATA
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  // STATES
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFieldErrors((previous) => ({
      ...previous,
      [name]: '',
    }));

    setErrorMessage('');
  };

  // VALIDATE FORM
  const validateForm = () => {
    const errors: FieldErrors = {};

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // HANDLE LOGIN
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // SEND LOGIN REQUEST TO BACKEND
      const response = await axiosInstance.post<LoginResponse>(
        '/api/v1/auth/login',
        {
          email: formData.email.trim(),
          password: formData.password,
        },
      );

      // GET USER DATA FROM BACKEND
      const user = response.data.data;

      // VALIDATE USER ROLE
      if (user.role !== 'CUSTOMER' && user.role !== 'EO') {
        setErrorMessage('Unknown account role');
        return;
      }

      // SAVE USER DATA TO ZUSTAND
      setAuth({
        username: user.username ?? user.email.split('@')[0],
        email: user.email,
        role: user.role,
      });

      // REFRESH AUTH SESSION IN REACT QUERY
      await queryClient.invalidateQueries({
        queryKey: ['auth', 'me'],
      });

      // REDIRECT BASED ON USER ROLE
      if (user.role === 'CUSTOMER') {
        router.replace('/');
      } else if (user.role === 'EO') {
        router.replace('/organizer-preview/dashboard');
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message;

        setErrorMessage(
          typeof message === 'string'
            ? message
            : 'Login failed. Please try again.',
        );
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // LOGIN MAIN CONTENT CARD
    <div className="flex flex-row items-center justify-center w-full min-h-screen px-4 py-6 sm:px-6 sm:py-8 lg:py-6 bg-[#F8FAFC]">
      {/* BACKGROUND + BORDER */}
      <div className="relative flex flex-col items-start w-full max-w-[400px] h-fit gap-y-8 px-4 py-6 sm:px-5 rounded-2xl bg-white border border-[#E2E8F0]/90">
        {/* OVERLAY + SHADOW */}
        <div className="absolute inset-0 rounded-2xl bg-white/[0.002] shadow-[0px_4px_24px_-4px_#0F172A0F] pointer-events-none" />

        {/* CARD HEADER */}
        <header className="relative flex flex-col items-start w-full h-fit gap-y-1.75">
          {/* HEADING 1 */}
          <h1 className="flex flex-col items-start w-full h-fit">
            <span className="w-full h-fit font-inter font-bold text-[26px] leading-8 tracking-[-0.65px] text-[#172554]">
              Welcome Back
            </span>
          </h1>

          {/* CONTAINER */}
          <div className="flex flex-col items-start w-full h-fit pb-[0.75px]">
            <p className="w-full h-fit font-inter font-normal text-sm leading-[22.8px] tracking-normal text-[#64748B]">
              Sign in to your Jovlen account to continue.
            </p>
          </div>
        </header>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative flex flex-col items-start w-full h-fit gap-y-5"
        >
          {/* EMAIL FIELD */}
          <div className="flex flex-col items-start w-full h-fit">
            {/* LABEL */}
            <label htmlFor="email" className="flex flex-col w-full h-fit">
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Email
              </span>
            </label>

            {/* CONTAINER */}
            <div className="relative flex flex-col items-start w-full h-fit py-2">
              {/* INPUT */}
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                required
                aria-invalid={!!fieldErrors.email}
                className={`flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-3.5 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border outline-none ${
                  fieldErrors.email ? 'border-red-500' : 'border-[#CBD5E1]'
                }`}
              />

              {/* EMAIL ERROR */}
              {fieldErrors.email && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          {/* PASSWORD FIELD */}
          <div className="flex flex-col items-start w-full h-fit">
            {/* LABEL */}
            <label htmlFor="password" className="flex flex-col w-full h-fit">
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Password
              </span>
            </label>

            {/* CONTAINER */}
            <div className="relative flex flex-col items-start w-full h-fit py-2">
              {/* INPUT */}
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                aria-invalid={!!fieldErrors.password}
                className={`flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-11 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border outline-none ${
                  fieldErrors.password ? 'border-red-500' : 'border-[#CBD5E1]'
                }`}
              />

              {/* SHOW / HIDE PASSWORD BUTTON */}
              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? 'Hide Password' : 'Show Password'}
                aria-pressed={showPassword}
                className="absolute right-0 top-3 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff size={16} className="text-[#475569]" />
                ) : (
                  <Eye size={16} className="text-[#475569]" />
                )}
              </button>

              {/* PASSWORD ERROR */}
              {fieldErrors.password && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* FORGOT PASSWORD LINK */}
            <div className="flex flex-row items-center justify-end w-full h-fit">
              <Link
                href="/forgot-password"
                className="font-inter font-normal text-sm text-[#E85D2A] leading-5 tracking-normal"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          {/* SERVER ERROR MESSAGE */}
          {errorMessage && (
            <p role="alert" className="w-full text-sm text-red-600">
              {errorMessage}
            </p>
          )}

          {/* SIGN IN BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex flex-row items-center justify-center w-full h-11 pt-[11.5px] pb-[12.5px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {/* TEXT */}
            <span className="w-fit h-fit font-inter font-semibold text-sm text-white leading-5 tracking-normal">
              {isLoading ? 'Signing In...' : 'Sign In'}
            </span>
          </button>

          {/* CREATE ACCOUNT LINK */}
          <div className="flex flex-row flex-wrap items-center justify-center w-full h-fit gap-x-1 gap-y-1 pt-[6.5px] pb-px">
            <span className="font-inter font-normal text-sm text-[#475569] leading-5 tracking-normal">
              Don't have a Jovlen account?
            </span>

            {/* LINK - CREATE ACCOUNT */}
            <Link
              href="/register"
              className="font-inter font-medium text-sm text-[#E85D2A] leading-5 tracking-normal"
            >
              Create Account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
