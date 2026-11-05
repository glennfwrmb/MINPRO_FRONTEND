
'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuthStore } from '@/store/useAuthStore';
import { axiosInstance } from '@/lib/axios-instance.lib';

type OrganizerProfileData = {
  organizationName: string;
  fullName: string;
  nik: string;
  nib: string;
  npwp: string | null;
  phoneNumber: string;
  businessAddress: string;
  logoUrl: string | null;
  username?: string;
  email?: string;
  role?: string;
};

type ProfileApiResponse = {
  success: boolean;
  message: string;
  data: OrganizerProfileData;
};

export default function OrganizerProfilePage() {
  const queryClient = useQueryClient();
  const { username, email, role, isChecked } = useAuthStore();

  const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [organizationName, setOrganizationName] = useState('');
  const [fullName, setFullName] = useState('');
  const [nik, setNik] = useState('');
  const [nib, setNib] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [npwp, setNpwp] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const {
    data: organizerProfile,
    isLoading,
    isError,
    error: profileError,
  } = useQuery({
    queryKey: ['organizer', 'profile'],
    enabled: isChecked && role === 'EO',
    queryFn: async (): Promise<OrganizerProfileData | null> => {
      try {
        const response = await axiosInstance.get<ProfileApiResponse>(
          '/api/v1/profiles/organizer',
        );

        return response.data.data;
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          error.response?.status === 404
        ) {
          return null;
        }

        throw error;
      }
    },
    retry: false,
  });

  const fillForm = (profile: OrganizerProfileData) => {
    setOrganizationName(profile.organizationName ?? '');
    setFullName(profile.fullName ?? '');
    setNik(profile.nik ?? '');
    setNib(profile.nib ?? '');
    setPhoneNumber(profile.phoneNumber ?? '');
    setNpwp(profile.npwp ?? '');
    setBusinessAddress(profile.businessAddress ?? '');
  };

  useEffect(() => {
    if (!organizerProfile) return;
    fillForm(organizerProfile);
  }, [organizerProfile]);

  useEffect(() => {
    return () => {
      if (logoPreview) URL.revokeObjectURL(logoPreview);
    };
  }, [logoPreview]);

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      toast.error('Logo harus berformat JPG atau PNG.');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran logo maksimal 5 MB.');
      event.target.value = '';
      return;
    }

    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
    event.target.value = '';
  };

  const handleDiscardChanges = () => {
    if (organizerProfile) {
      fillForm(organizerProfile);
    } else {
      setOrganizationName('');
      setFullName('');
      setNik('');
      setNib('');
      setPhoneNumber('');
      setNpwp('');
      setBusinessAddress('');
    }

    setLogoFile(null);
    setLogoPreview(null);
    toast.info('Changes discarded.');
  };

  const handleConfirmSave = async () => {
    if (isSaving) return;

    const payload = {
      organizationName: organizationName.trim(),
      fullName: fullName.trim(),
      nik: nik.trim(),
      nib: nib.trim(),
      phoneNumber: phoneNumber.trim(),
      npwp: npwp.trim() || undefined,
      businessAddress: businessAddress.trim(),
    };

    if (
      !payload.organizationName ||
      !payload.fullName ||
      !payload.nik ||
      !payload.nib ||
      !payload.phoneNumber ||
      !payload.businessAddress
    ) {
      toast.error('Please complete all required fields.');
      return;
    }

    if (!/^\d{16}$/.test(payload.nik)) {
      toast.error('NIK harus terdiri dari 16 digit.');
      return;
    }

    if (!/^\d{13}$/.test(payload.nib)) {
      toast.error('NIB harus terdiri dari 13 digit.');
      return;
    }

    setIsSaving(true);

    try {
      await axiosInstance.put('/api/v1/profiles/organizer', payload);

      if (logoFile) {
        const formData = new FormData();
        formData.append('logo', logoFile);

        try {
          await axiosInstance.patch(
            '/api/v1/profiles/organizer/logo',
            formData,
          );

          setLogoFile(null);
          setLogoPreview(null);
        } catch (uploadError) {
          console.error('Failed to upload organizer logo:', uploadError);

          toast.warning(
            'Organization details tersimpan, tetapi upload logo gagal.',
          );

          setIsConfirmSaveOpen(false);
          return;
        }
      }

      setIsConfirmSaveOpen(false);
      toast.success('Organization profile updated successfully.');
    } catch (error) {
      console.error('Failed to save organizer profile:', error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            'Failed to save organization profile.',
        );
      } else {
        toast.error('Failed to save organization profile.');
      }
    } finally {
      await queryClient.invalidateQueries({
        queryKey: ['organizer', 'profile'],
      });

      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full h-fit gap-y-6 px-8 py-6">
      {isLoading && (
        <p className="text-sm text-[#4D5E81]">
          Loading organization profile...
        </p>
      )}

      {isError && (
        <p className="text-sm text-red-600">
          {axios.isAxiosError(profileError)
            ? profileError.response?.data?.message ||
              'Failed to load organization profile.'
            : 'Failed to load organization profile.'}
        </p>
      )}

      <div className="relative flex flex-col items-start w-full max-w-[768px] h-fit gap-y-6 p-6 rounded-xl bg-white shadow-[0px_4px_16px_-2px_#061B3A0A,0px_1px_3px_0px_#061B3A05]">
        <div className="flex flex-col items-start w-full h-fit gap-y-1 pb-4 border-b-2 border-[#EFF4FF]">
          <h2 className="font-sans font-semibold text-xl leading-7 tracking-[-0.5px] text-[#061B3A]">
            Edit Profile
          </h2>

          <p className="font-sans font-normal text-sm leading-5 text-[#4D5E81]">
            Edit your organization information and profile details.
          </p>
        </div>

        <div className="flex flex-row items-center justify-between w-full h-fit gap-x-4 p-4 rounded-lg bg-[#EFF4FF]">
          <div className="flex flex-row items-center gap-x-3">
            <div className="flex flex-row items-center justify-center w-14 h-14 rounded-lg bg-white border border-[#E2E8F0] overflow-hidden">
              <img
                src={
                  logoPreview ||
                  organizerProfile?.logoUrl ||
                  '/jovlen-sporty.svg'
                }
                alt="Organization Logo"
                className="w-10 h-10 object-contain"
              />
            </div>

            <div className="flex flex-col items-start gap-y-1">
              <span className="font-sans font-semibold text-sm text-[#061B3A]">
                Organization Logo *
              </span>

              <p className="font-sans font-normal text-xs text-[#4D5E81]">
                Required. Recommended size: 400 × 400 px. JPG or PNG.
              </p>
            </div>
          </div>

          <label
            htmlFor="organizationLogo"
            className="flex flex-row items-center justify-center gap-x-2 w-fit h-9 px-4 rounded-md bg-white border border-[#E2E8F0] font-sans font-semibold text-xs text-[#061B3A] cursor-pointer"
          >
            Change Logo
          </label>

          <input
            type="file"
            id="organizationLogo"
            name="organizationLogo"
            accept="image/jpeg,image/png"
            onChange={handleLogoChange}
            className="hidden"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 w-full h-fit gap-x-4 gap-y-4">
          <div className="flex flex-col items-start w-full gap-y-1">
            <label
              htmlFor="organizationName"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Organization Name *
            </label>

            <input
              type="text"
              id="organizationName"
              name="organizationName"
              placeholder="Enter organization name"
              value={organizationName}
              onChange={(event) =>
                setOrganizationName(event.target.value)
              }
              required
              className="w-full h-10 px-4 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
            />
          </div>

          <div className="flex flex-col items-start w-full gap-y-1">
            <label
              htmlFor="fullName"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Full Name *
            </label>

            <div className="relative w-full">
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter PIC full name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
              />

              <img
                src="/user.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4"
              />
            </div>
          </div>

          <div className="flex flex-col items-start w-full gap-y-1">
            <div className="flex flex-row items-center justify-between w-full">
              <label
                htmlFor="nik"
                className="font-sans font-semibold text-sm text-[#061B3A]"
              >
                NIK (National ID Number) *
              </label>

              <div className="flex flex-row items-center gap-x-1">
                <img src="/padlock.svg" alt="" className="w-3 h-3" />
                <span className="font-sans text-xs text-[#4D5E81]">
                  16 Digits
                </span>
              </div>
            </div>

            <div className="relative w-full">
              <input
                type="text"
                id="nik"
                name="nik"
                value={nik}
                readOnly
                tabIndex={-1}
                placeholder="NIK from registration"
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none cursor-default"
              />

              <img
                src="/padlock.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
              />
            </div>

            <p className="font-sans text-xs text-[#4D5E81]">
              NIK cannot be changed after registration.
            </p>
          </div>

          <div className="flex flex-col items-start w-full gap-y-1">
            <div className="flex flex-row items-center justify-between w-full">
              <label
                htmlFor="nib"
                className="font-sans font-semibold text-sm text-[#061B3A]"
              >
                NIB (Business Identification Number) *
              </label>

              <div className="flex flex-row items-center gap-x-1">
                <img src="/padlock.svg" alt="" className="w-3 h-3" />
                <span className="font-sans text-xs text-[#4D5E81]">
                  13 Digits
                </span>
              </div>
            </div>

            <div className="relative w-full">
              <input
                type="text"
                id="nib"
                name="nib"
                value={nib}
                readOnly
                tabIndex={-1}
                placeholder="NIB from registration"
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none cursor-default"
              />

              <img
                src="/padlock.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
              />
            </div>

            <p className="font-sans text-xs text-[#4D5E81]">
              NIB cannot be changed after registration.
            </p>
          </div>

          <div className="flex flex-col items-start w-full gap-y-1">
            <label
              htmlFor="phoneNumber"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Phone Number *
            </label>

            <div className="relative w-full">
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                required
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
              />

              <img
                src="/phone-number.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4"
              />
            </div>
          </div>

          <div className="flex flex-col items-start w-full gap-y-1">
            <div className="flex flex-row items-center justify-between w-full">
              <label
                htmlFor="npwp"
                className="font-sans font-semibold text-sm text-[#061B3A]"
              >
                NPWP (Tax ID)
              </label>

              <span className="px-2 rounded bg-[#EFF4FF] font-sans text-xs text-[#52688C]">
                Optional
              </span>
            </div>

            <input
              type="text"
              id="npwp"
              name="npwp"
              placeholder="Enter NPWP"
              value={npwp}
              onChange={(event) => setNpwp(event.target.value)}
              className="w-full h-10 px-4 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
            />
          </div>

          <div className="flex flex-col items-start w-full gap-y-1 col-span-2">
            <label
              htmlFor="businessAddress"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Business Address *
            </label>

            <textarea
              id="businessAddress"
              name="businessAddress"
              placeholder="Enter business address"
              value={businessAddress}
              onChange={(event) =>
                setBusinessAddress(event.target.value)
              }
              required
              className="w-full h-20 p-4 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none resize-none"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start w-full max-w-[768px] h-fit gap-y-4 p-6 rounded-xl bg-[#EFF4FF]">
        <div className="flex flex-row items-center gap-x-2">
          <img src="/padlock.svg" alt="" className="w-4 h-4" />

          <h3 className="font-sans font-semibold text-base text-[#061B3A]">
            Account Information
          </h3>
        </div>

        <div className="grid grid-cols-3 w-full gap-x-3">
          <div className="flex flex-col gap-y-1 p-3 rounded-lg bg-white">
            <label
              htmlFor="username"
              className="font-sans font-semibold text-xs text-[#061B3A]"
            >
              Username
            </label>

            <input
              type="text"
              id="username"
              name="username"
              value={organizerProfile?.username ?? username ?? ''}
              readOnly
              placeholder="Enter username"
              className="w-full h-8 px-2 rounded-md bg-[#EFF4FF] text-xs text-[#061B3A] outline-none"
            />
          </div>

          <div className="flex flex-col gap-y-1 p-3 rounded-lg bg-white">
            <label
              htmlFor="email"
              className="font-sans font-semibold text-xs text-[#061B3A]"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              value={organizerProfile?.email ?? email ?? ''}
              readOnly
              placeholder="Enter email address"
              className="w-full h-8 px-2 rounded-md bg-[#EFF4FF] text-xs text-[#061B3A] outline-none"
            />
          </div>

          <div className="flex flex-col gap-y-2 p-3 rounded-lg bg-white">
            <div className="flex flex-row items-center justify-between">
              <span className="font-sans font-semibold text-xs text-[#061B3A]">
                Account Role
              </span>

              <img
                src="/padlock.svg"
                alt="Permanent Account Role"
                className="w-3.5 h-3.5"
              />
            </div>

            <div className="flex flex-row items-center">
              <span className="px-2 py-0.5 rounded-full bg-[#061B3A] font-sans font-bold text-[10px] text-white">
                EVENT ORGANIZER
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-row items-center justify-end w-full max-w-[768px] gap-x-4">
        <button
          type="button"
          onClick={handleDiscardChanges}
          disabled={isSaving}
          className="font-sans font-medium text-xs text-[#061B3A] cursor-pointer disabled:opacity-50"
        >
          Discard Changes
        </button>

        <button
          type="button"
          onClick={() => setIsConfirmSaveOpen(true)}
          disabled={isSaving || isLoading || isError || !isChecked || role !== 'EO'}
          className="flex flex-row items-center justify-center gap-x-2 h-10 px-6 rounded-lg bg-[#FF6B1A] font-sans font-semibold text-xs text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src="/save-changes.svg"
            alt=""
            className="w-3.5 h-3.5"
          />
          Save Changes
        </button>
      </div>

      {isConfirmSaveOpen && (
        <div className="fixed inset-0 z-50 flex flex-row items-center justify-center bg-[#061B3A]/50 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-save-title"
            className="relative flex flex-col items-center w-full max-w-[448px] gap-y-4 p-6 rounded-2xl bg-white border border-[#EFF4FF] shadow-[0px_20px_30px_-6px_#061B3A1F]"
          >
            <h3
              id="confirm-save-title"
              className="font-sans font-bold text-xl text-[#061B3A]"
            >
              Confirm Save
            </h3>

            <p className="font-sans font-normal text-sm leading-5 text-[#4D5E81] text-center">
              Are you sure you want to save the changes to your
              organization profile?
            </p>

            <button
              type="button"
              onClick={() => setIsConfirmSaveOpen(false)}
              disabled={isSaving}
              className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 cursor-pointer disabled:opacity-50"
            >
              <img
                src="/close.svg"
                alt="Close"
                className="w-3 h-3"
              />
            </button>

            <div className="flex flex-row items-center w-full gap-x-2 mt-2">
              <button
                type="button"
                onClick={() => setIsConfirmSaveOpen(false)}
                disabled={isSaving}
                className="flex-1 h-10 rounded-xl border border-[#EFF4FF] bg-white font-sans font-semibold text-sm text-[#061B3A] cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmSave}
                disabled={isSaving}
                className="flex-1 flex flex-row items-center justify-center gap-x-2 h-10 rounded-xl bg-[#FF6B1A] font-sans font-semibold text-sm text-white cursor-pointer disabled:opacity-50"
              >
                <img
                  src="/check.svg"
                  alt=""
                  className="w-3 h-3"
                />
                {isSaving ? 'Saving...' : 'Confirm Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
