
'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { axiosInstance } from '@/lib/axios-instance.lib';

type AccountType = 'CUSTOMER' | 'EO';

type RegisterFormData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  nik: string;
  nib: string;
  referralCode: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const [accountType, setAccountType] = useState<AccountType>('CUSTOMER');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState<RegisterFormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    nik: '',
    nib: '',
    referralCode: '',
  });

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    if (!agreeTerms) {
      setErrorMessage('Please confirm that your information is accurate');
      return;
    }

    const password = formData.password;

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[^A-Za-z0-9]/.test(password)
    ) {
      setErrorMessage(
        'Password must contain at least 8 characters, uppercase, lowercase, number, and special character',
      );
      return;
    }

    if (formData.username.trim().length < 3) {
      setErrorMessage('Username must be at least 3 characters');
      return;
    }

    if (accountType === 'EO') {
      if (!/^[0-9]{16}$/.test(formData.nik)) {
        setErrorMessage('NIK must contain exactly 16 digits');
        return;
      }

      if (!/^[0-9]{13}$/.test(formData.nib)) {
        setErrorMessage('NIB must contain exactly 13 digits');
        return;
      }
    }

    setIsLoading(true);

    try {
      const endpoint =
        accountType === 'EO'
          ? '/api/v1/auth/register/eo'
          : '/api/v1/auth/register/customer';

      const payload =
        accountType === 'EO'
          ? {
              username: formData.username.trim(),
              email: formData.email.trim(),
              password: formData.password,
              nik: formData.nik,
              nib: formData.nib,
            }
          : {
              username: formData.username.trim(),
              email: formData.email.trim(),
              password: formData.password,
              ...(formData.referralCode.trim()
                ? { referralCode: formData.referralCode.trim().toUpperCase() }
                : {}),
            };

      await axiosInstance.post(endpoint, payload);

      router.push('/login');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message;

        setErrorMessage(
          typeof message === 'string'
            ? message
            : 'Registration failed. Please check your information.',
        );
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-row items-center justify-center w-full h-fit px-4 py-10">
      {/* CONTAINER */}
      <div className="flex flex-col items-start w-130 h-fit">
        {/* CARD CONTAINER */}
        <div className="flex flex-col items-start w-full h-fit gap-y-6.75 px-10 py-8 rounded-2xl bg-white border border-[#E5E7EB]/90 shadow-[0px_2px_12px_0px_#10213B0A]">
          {/* HEADER */}
          <header className="flex flex-col items-start w-full h-fit gap-y-[7.38px]">
            {/* HEADING 1 */}
            <h1 className="flex flex-col items-center w-full h-fit">
              <span className="w-fit h-fit font-sans font-bold text-[28px] text-[#10213B] leading-8 tracking-[-0.7px]">
                Join Jovlen
              </span>
            </h1>

            {/* CONTAINER */}
            <div className="flex flex-col items-center w-full h-fit">
              <p className="w-fit h-fit font-sans font-normal text-sm text-center text-[#4B5565] leading-[22.8px]">
                Create your account to discover events and connect with event
                organizers
              </p>
            </div>
          </header>

          {/* FORM ELEMENTS */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-start w-full h-fit gap-y-3.75 pb-1"
          >
            {/* ACCOUNT TYPE */}
            <fieldset className="flex flex-col items-start w-full h-fit gap-y-2">
              {/* LABEL */}
              <legend className="flex flex-col items-start w-full h-fit font-sans font-semibold text-sm text-[#10213B] leading-[19.5px]">
                Account Type
              </legend>
            </fieldset>

            {/* RADIOGROUP - ACCOUNT TYPE */}
            <div className="flex flex-row items-center w-full h-fit gap-x-3">
              {/* LABEL - OPTION 1 */}
              <label
                className={`flex flex-row flex-1 items-center justify-center h-fit px-3 py-3 rounded-xl border-2 cursor-pointer ${
                  accountType === 'CUSTOMER'
                    ? 'bg-[#FFF4EE]/30 border-[#E85D2A]'
                    : 'bg-white border-[#E5E7EB]'
                }`}
              >
                <input
                  type="radio"
                  name="accountType"
                  value="CUSTOMER"
                  checked={accountType === 'CUSTOMER'}
                  onChange={() => {
                    setAccountType('CUSTOMER');
                    setErrorMessage('');
                  }}
                  className="sr-only"
                />

                {/* CONTAINER */}
                <div className="flex flex-row items-center justify-start w-fit h-fit gap-2">
                  {/* BACKGROUND + BORDER */}
                  <span
                    className={`flex flex-row items-center justify-center w-4 h-4 rounded-full bg-white border-2 ${
                      accountType === 'CUSTOMER'
                        ? 'border-[#E85D2A]'
                        : 'border-[#D1D5DB]'
                    }`}
                  >
                    {accountType === 'CUSTOMER' && (
                      <span className="w-2 h-2 rounded-full bg-[#E85D2A]" />
                    )}
                  </span>

                  {/* CONTAINER */}
                  <div className="w-fit h-fit">
                    <span className="block font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                      Customer / Attendees
                    </span>
                  </div>
                </div>
              </label>

              {/* LABEL - OPTION 2 */}
              <label
                className={`flex flex-row flex-1 items-center justify-center h-fit px-3 py-3 rounded-xl border-2 cursor-pointer ${
                  accountType === 'EO'
                    ? 'bg-[#FFF4EE]/30 border-[#E85D2A]'
                    : 'bg-white border-[#E5E7EB]'
                }`}
              >
                <input
                  type="radio"
                  name="accountType"
                  value="EO"
                  checked={accountType === 'EO'}
                  onChange={() => {
                    setAccountType('EO');
                    setErrorMessage('');
                  }}
                  className="sr-only"
                />

                {/* CONTAINER */}
                <div className="flex flex-row items-center justify-start w-fit h-fit gap-2">
                  {/* BACKGROUND + BORDER */}
                  <span
                    className={`flex flex-row items-center justify-center w-4 h-4 rounded-full bg-white border-2 ${
                      accountType === 'EO'
                        ? 'border-[#E85D2A]'
                        : 'border-[#D1D5DB]'
                    }`}
                  >
                    {accountType === 'EO' && (
                      <span className="w-2 h-2 rounded-full bg-[#E85D2A]" />
                    )}
                  </span>

                  {/* CONTAINER */}
                  <div className="w-fit h-fit">
                    <span className="block font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                      Event Organizer (EO)
                    </span>
                  </div>
                </div>
              </label>
            </div>

            {/* EMAIL ADDRESS */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="email"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Email Address
                </span>
              </label>

              {/* INPUT */}
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
              />
            </div>

            {/* NIK & NIB - EVENT ORGANIZER ONLY */}
            {accountType === 'EO' && (
              <>
                {/* NIK */}
                <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
                  <label
                    htmlFor="nik"
                    className="font-sans font-semibold text-sm text-[#10213B]"
                  >
                    NIK (National ID Number)
                  </label>

                  <input
                    type="text"
                    id="nik"
                    name="nik"
                    value={formData.nik}
                    onChange={handleChange}
                    inputMode="numeric"
                    maxLength={16}
                    pattern="[0-9]{16}"
                    placeholder="Enter 16-digit NIK"
                    required
                    className="w-full h-11 px-4 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                  />
                </div>

                {/* NIB */}
                <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
                  <label
                    htmlFor="nib"
                    className="font-sans font-semibold text-sm text-[#10213B]"
                  >
                    NIB (Business Identification Number)
                  </label>

                  <input
                    type="text"
                    id="nib"
                    name="nib"
                    value={formData.nib}
                    onChange={handleChange}
                    inputMode="numeric"
                    maxLength={13}
                    pattern="[0-9]{13}"
                    placeholder="Enter 13-digit NIB"
                    required
                    className="w-full h-11 px-4 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                  />
                </div>
              </>
            )}

            {/* USERNAME */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="username"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Username
                </span>
              </label>

              {/* INPUT */}
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                minLength={3}
                autoComplete="username"
                className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
              />
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="password"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Password
                </span>
              </label>

              {/* CONTAINER */}
              <div className="relative flex flex-col items-start w-full h-fit">
                {/* INPUT */}
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                />

                {/* BUTTON */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide Password' : 'Show Password'}
                  className="absolute right-0 top-0 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
                >
                  {/* SVG - EYE ICON */}
                  <img
                    src="/eye.svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="confirmPassword"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Confirm Password
                </span>
              </label>

              {/* CONTAINER */}
              <div className="relative flex flex-col items-start w-full h-fit">
                {/* INPUT */}
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                />

                {/* BUTTON */}
                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide Confirm Password'
                      : 'Show Confirm Password'
                  }
                  className="absolute right-0 top-0 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
                >
                  {/* SVG - EYE ICON */}
                  <img
                    src="/eye.svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </button>
              </div>
            </div>

            {/* REFERRAL CODE - CUSTOMER ONLY */}
            {accountType === 'CUSTOMER' && (
              <div className="flex flex-col items-start w-full h-fit gap-y-1.5 pt-px">
                <label
                  htmlFor="referralCode"
                  className="flex flex-row items-end justify-start w-full h-[19.5px] gap-x-1"
                >
                  <span className="w-fit h-fit font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                    Referral Code
                  </span>

                  <span className="w-fit h-fit font-sans font-normal text-xs text-[#6B7280] leading-4.5 tracking-normal">
                    (Optional)
                  </span>
                </label>

                <input
                  type="text"
                  id="referralCode"
                  name="referralCode"
                  value={formData.referralCode}
                  onChange={handleChange}
                  className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                />
              </div>
            )}

            {/* TERM CHECKBOX - LABEL */}
            <div className="flex flex-row items-start w-full h-fit gap-x-2.5 pt-1.25 pb-2.25">
              {/* INPUT MARGIN */}
              <div className="flex flex-col items-start w-4 h-4.5 pt-0.5">
                {/* INPUT - CHECKBOX */}
                <input
                  type="checkbox"
                  id="agreeTerms"
                  name="agreeTerms"
                  checked={agreeTerms}
                  onChange={(event) =>
                    setAgreeTerms(event.target.checked)
                  }
                  required
                  className="w-4 h-4 rounded-[2.5px] bg-white border border-[#767676]"
                />
              </div>

              {/* TEXT */}
              <label
                htmlFor="agreeTerms"
                className="w-fit h-fit font-sans font-semibold text-sm text-[#E85D2A] leading-[16.3px] tracking-normal pt-px cursor-pointer"
              >
                I confirm that the information provided is accurate.
              </label>
            </div>

            {/* ERROR MESSAGE */}
            {errorMessage && (
              <p
                role="alert"
                className="w-full text-sm text-red-600 leading-5"
              >
                {errorMessage}
              </p>
            )}

            {/* PRIMARY SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex flex-row items-center justify-center w-full h-12 pt-[11.75px] pb-[13.25px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {/* TEXT */}
              <span className="w-fit h-fit font-sans font-semibold text-[15px] text-white leading-[22.5px] tracking-normal">
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </span>
            </button>
          </form>

          {/* CENTERED FOOTER LINE BENEATH BUTTON */}
          <div className="flex flex-row items-center justify-center w-full h-[28.5px] gap-x-1">
            <span className="font-sans font-normal text-[13px] text-[#4B5565] leading-[19.5px] tracking-normal">
              Already have a Jovlen account?
            </span>

            {/* LINK - SIGN IN */}
            <a
              href="/login"
              className="font-sans font-semibold text-[13px] text-[#E85D2A] leading-[19.5px] tracking-normal"
            >
              Sign In
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
