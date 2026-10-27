
'use client';

import { useState } from 'react';
import { Save } from 'lucide-react';
import ProfilePhoto from './ProfilePhoto';
import PersonalDetails from './PersonalDetails';
import AccountInformation from './AccountInformation';
import ConfirmSaveModal from './ConfirmSaveModal';

export default function EditProfile() {
  // Personal Details
  const [fullName, setFullName] = useState('Alex Pratama');
  const [phoneNumber, setPhoneNumber] = useState('+62 812-3456-7890');
  const [dateOfBirth, setDateOfBirth] = useState('1996-08-14');

  // Account Information
  const [username, setUsername] = useState('alexpratama');
  const [email, setEmail] = useState('alex.pratama@example.com');

  // Confirm Save Modal
  const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);

  // Referral Code
  const referralCode = 'JVLN-ALEX99';

  function handleSaveChanges() {
    // Sambungkan ke API update profile setelah endpoint backend tersedia.
    setIsConfirmSaveOpen(false);

    alert(
      'UI siap. Hubungkan tombol ini ke API untuk menyimpan perubahan.'
    );
  }

  return (
    <>
      {/* Edit Profile Card */}
      <section className="mx-auto max-w-164 rounded-xl border border-[#F0F2F8] bg-white p-5 shadow-sm sm:p-6">
        {/* Card Header */}
        <div className="border-b border-[#E7ECF7] pb-4">
          <h2 className="text-base font-semibold">
            Edit Profile
          </h2>

          <p className="mt-1 text-xs text-[#52688C]">
            Edit your personal information and profile picture.
          </p>
        </div>

        {/* Profile Photo */}
        <ProfilePhoto />

        {/* Personal Details */}
        <PersonalDetails
          fullName={fullName}
          setFullName={setFullName}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          dateOfBirth={dateOfBirth}
          setDateOfBirth={setDateOfBirth}
        />

        {/* Account Information */}
        <AccountInformation
          username={username}
          setUsername={setUsername}
          email={email}
          setEmail={setEmail}
          referralCode={referralCode}
        />

        {/* Save Changes */}
        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={() => setIsConfirmSaveOpen(true)}
            className="flex h-9 items-center gap-2 rounded-full bg-[#FF650F] px-5 text-xs font-semibold text-white shadow-md transition hover:bg-[#E95700]"
          >
            <Save size={13} />
            Save Changes
          </button>
        </div>
      </section>

      {/* Confirm Save Modal */}
      <ConfirmSaveModal
        isOpen={isConfirmSaveOpen}
        onClose={() => setIsConfirmSaveOpen(false)}
        onConfirm={handleSaveChanges}
      />
    </>
  );
}
