
'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react';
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

type FieldErrors = Partial<Record<keyof RegisterFormData | 'agreeTerms', string>>;

const validateField = (
  name: keyof RegisterFormData,
  value: string,
  data: RegisterFormData,
): string => {
  switch (name) {
    case 'email':
      if (!value.trim()) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Please enter a valid email address';
      }
      return '';

    case 'username':
      if (!value.trim()) return 'Username is required';
      if (value.trim().length < 3) {
        return 'Username must be at least 3 characters';
      }
      return '';

    case 'password':
      if (!value) return 'Password is required';
      if (value.length < 8) {
        return 'Password must be at least 8 characters';
      }
      if (!/[A-Z]/.test(value)) {
        return 'Password must contain at least 1 uppercase letter';
      }
      if (!/[a-z]/.test(value)) {
        return 'Password must contain at least 1 lowercase letter';
      }
      if (!/[0-9]/.test(value)) {
        return 'Password must contain at least 1 number';
      }
      if (!/[^A-Za-z0-9]/.test(value)) {
        return 'Password must contain at least 1 special character';
      }
      return '';

    case 'confirmPassword':
      if (!value) return 'Please confirm your password';
      if (value !== data.password) return 'Passwords do not match';
      return '';

    case 'nik':
      if (!value) return 'NIK is required';
      if (!/^[0-9]{16}$/.test(value)) {
        return 'NIK must contain exactly 16 digits';
      }
      return '';

    case 'nib':
      if (!value) return 'NIB is required';
      if (!/^[0-9]{13}$/.test(value)) {
        return 'NIB must contain exactly 13 digits';
      }
      return '';

    default:
      return '';
  }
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
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touchedFields, setTouchedFields] = useState<
    Partial<Record<keyof RegisterFormData, boolean>>
  >({});

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const field = name as keyof RegisterFormData;

    const updatedData = {
      ...formData,
      [field]: value,
    };

    setFormData(updatedData);
    setErrorMessage('');

    if (touchedFields[field] || fieldErrors[field]) {
      setFieldErrors((previous) => ({
        ...previous,
        [field]: validateField(field, value, updatedData),
        ...(field === 'password' &&
        (touchedFields.confirmPassword || previous.confirmPassword)
          ? {
              confirmPassword: validateField(
                'confirmPassword',
                updatedData.confirmPassword,
                updatedData,
              ),
            }
          : {}),
      }));
    }
  };

  const handleBlur = (field: keyof RegisterFormData) => {
    setTouchedFields((previous) => ({
      ...previous,
      [field]: true,
    }));

    setFieldErrors((previous) => ({
      ...previous,
      [field]: validateField(field, formData[field], formData),
    }));
  };

  const validateForm = () => {
    const errors: FieldErrors = {};

    const fields: (keyof RegisterFormData)[] = [
      'email',
      'username',
      'password',
      'confirmPassword',
    ];

    if (accountType === 'EO') {
      fields.push('nik', 'nib');
    }

    for (const field of fields) {
      const message = validateField(field, formData[field], formData);
      if (message) {
        errors[field] = message;
      }
    }

    if (!agreeTerms) {
      errors.agreeTerms = 'Please confirm that your information is accurate';
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleAccountTypeChange = (type: AccountType) => {
    setAccountType(type);
    setErrorMessage('');
    setFieldErrors({});
    setTouchedFields({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    if (!validateForm()) return;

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
                ? {
                    referralCode: formData.referralCode.trim().toUpperCase(),
                  }
                : {}),
            };

      await axiosInstance.post(endpoint, payload);

      router.push('/login');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message;

        const serverMessage =
          typeof message === 'string'
            ? message
            : 'Registration failed. Please check your information.';

        const duplicateFields: Record<string, keyof RegisterFormData> = {
          'Email already exists': 'email',
          'Username already exists': 'username',
          'NIK already exists': 'nik',
          'NIB already exists': 'nib',
          'Referral code not found': 'referralCode',
        };

        const errorField = duplicateFields[serverMessage];

        if (errorField) {
          setFieldErrors((previous) => ({
            ...previous,
            [errorField]: serverMessage,
          }));
        } else {
          setErrorMessage(serverMessage);
        }
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const inputClassName = (field: keyof RegisterFormData) =>
    `w-full h-11 rounded-lg bg-white border outline-none ${
      fieldErrors[field]
        ? 'border-red-500 focus:border-red-500'
        : 'border-[#E5E7EB] focus:border-[#E85D2A]'
    }`;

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
            noValidate
            className="flex flex-col items-start w-full h-fit gap-y-3.75 pb-1"
          >
            {/* ACCOUNT TYPE */}
            <fieldset className="flex flex-col items-start w-full h-fit gap-y-2">
              <legend className="flex flex-col items-start w-full h-fit font-sans font-semibold text-sm text-[#10213B] leading-[19.5px]">
                Account Type
              </legend>
            </fieldset>

            {/* RADIOGROUP - ACCOUNT TYPE */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center w-full h-fit gap-3">
              {/* CUSTOMER OPTION */}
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
                  onChange={() => handleAccountTypeChange('CUSTOMER')}
                  className="sr-only"
                />

                <div className="flex flex-row items-center justify-start w-fit h-fit gap-2">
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

                  <div className="w-fit h-fit">
                    <span className="block font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                      Customer / Attendees
                    </span>
                  </div>
                </div>
              </label>

              {/* EO OPTION */}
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
                  onChange={() => handleAccountTypeChange('EO')}
                  className="sr-only"
                />

                <div className="flex flex-row items-center justify-start w-fit h-fit gap-2">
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

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur('email')}
                required
                autoComplete="email"
                aria-invalid={!!fieldErrors.email}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                className={inputClassName('email')}
              />

              {fieldErrors.email && (
                <p id="email-error" role="alert" className="text-xs text-red-600">
                  {fieldErrors.email}
                </p>
              )}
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
                    onBlur={() => handleBlur('nik')}
                    inputMode="numeric"
                    maxLength={16}
                    pattern="[0-9]{16}"
                    placeholder="Enter 16-digit NIK"
                    required
                    aria-invalid={!!fieldErrors.nik}
                    className={`${inputClassName('nik')} px-4`}
                  />

                  {fieldErrors.nik && (
                    <p role="alert" className="text-xs text-red-600">
                      {fieldErrors.nik}
                    </p>
                  )}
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
                    onBlur={() => handleBlur('nib')}
                    inputMode="numeric"
                    maxLength={13}
                    pattern="[0-9]{13}"
                    placeholder="Enter 13-digit NIB"
                    required
                    aria-invalid={!!fieldErrors.nib}
                    className={`${inputClassName('nib')} px-4`}
                  />

                  {fieldErrors.nib && (
                    <p role="alert" className="text-xs text-red-600">
                      {fieldErrors.nib}
                    </p>
                  )}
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

              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onBlur={() => handleBlur('username')}
                required
                minLength={3}
                autoComplete="username"
                aria-invalid={!!fieldErrors.username}
                className={inputClassName('username')}
              />

              {fieldErrors.username && (
                <p role="alert" className="text-xs text-red-600">
                  {fieldErrors.username}
                </p>
              )}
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

              <div className="relative flex flex-col items-start w-full h-fit">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={() => handleBlur('password')}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  aria-invalid={!!fieldErrors.password}
                  className={`${inputClassName('password')} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? 'Hide Password' : 'Show Password'}
                  aria-pressed={showPassword}
                  className="absolute right-0 top-0 flex flex-row items-center justify-center w-11 h-11 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={17} className="text-[#10213B]" />
                  ) : (
                    <Eye size={17} className="text-[#10213B]" />
                  )}
                </button>
              </div>

              {fieldErrors.password && (
                <p role="alert" className="text-xs text-red-600">
                  {fieldErrors.password}
                </p>
              )}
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

              <div className="relative flex flex-col items-start w-full h-fit">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={() => handleBlur('confirmPassword')}
                  required
                  autoComplete="new-password"
                  aria-invalid={!!fieldErrors.confirmPassword}
                  className={`${inputClassName('confirmPassword')} pr-12`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide Confirm Password'
                      : 'Show Confirm Password'
                  }
                  aria-pressed={showConfirmPassword}
                  className="absolute right-0 top-0 flex flex-row items-center justify-center w-11 h-11 cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} className="text-[#10213B]" />
                  ) : (
                    <Eye size={17} className="text-[#10213B]" />
                  )}
                </button>
              </div>

              {fieldErrors.confirmPassword && (
                <p role="alert" className="text-xs text-red-600">
                  {fieldErrors.confirmPassword}
                </p>
              )}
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
                  className={inputClassName('referralCode')}
                />

                {fieldErrors.referralCode && (
                  <p role="alert" className="text-xs text-red-600">
                    {fieldErrors.referralCode}
                  </p>
                )}
              </div>
            )}

            {/* TERM CHECKBOX - LABEL */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1">
              <div className="flex flex-row items-start w-full h-fit gap-x-2.5 pt-1.25 pb-2.25">
                <div className="flex flex-col items-start w-4 h-4.5 pt-0.5">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    name="agreeTerms"
                    checked={agreeTerms}
                    onChange={(event) => {
                      setAgreeTerms(event.target.checked);
                      if (event.target.checked) {
                        setFieldErrors((previous) => ({
                          ...previous,
                          agreeTerms: '',
                        }));
                      }
                    }}
                    required
                    className="w-4 h-4 rounded-[2.5px] bg-white border border-[#767676]"
                  />
                </div>

                <label
                  htmlFor="agreeTerms"
                  className="w-fit h-fit font-sans font-semibold text-sm text-[#E85D2A] leading-[16.3px] tracking-normal pt-px cursor-pointer"
                >
                  I confirm that the information provided is accurate.
                </label>
              </div>

              {fieldErrors.agreeTerms && (
                <p role="alert" className="text-xs text-red-600">
                  {fieldErrors.agreeTerms}
                </p>
              )}
            </div>

            {/* SERVER ERROR MESSAGE */}
            {errorMessage && (
              <p role="alert" className="w-full text-sm text-red-600 leading-5">
                {errorMessage}
              </p>
            )}

            {/* PRIMARY SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex flex-row items-center justify-center w-full h-12 pt-[11.75px] pb-[13.25px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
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
