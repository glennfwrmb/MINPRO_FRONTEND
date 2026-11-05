
'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import { toast } from 'react-toastify';
import { useAuthStore } from '@/store/useAuthStore';

export default function CustomerProfile() {
  const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);
  const { username, email, role, isChecked } = useAuthStore();

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      toast.error('Foto harus berformat JPG atau PNG.');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran foto maksimal 5 MB.');
      event.target.value = '';
      return;
    }

    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleConfirmSave = () => {
    // Endpoint update Customer Profile belum diberikan.
    // Jangan menganggap perubahan tersimpan sebelum backend merespons sukses.
    setIsConfirmSaveOpen(false);
    toast.info('Penyimpanan belum terhubung ke API Customer Profile.');
  };

  return (
    <>
      {/* MAIN */}
      <main className="flex flex-col items-start w-full h-fit pb-3.5 bg-[#F8F9FF]">
        {/* CONTAINER */}
        <div className="flex flex-col items-center w-full h-fit gap-y-6 px-8 pt-0 pb-6">
          {/* FORM - EDIT PROFILE */}
          <div className="relative flex flex-col items-start w-4xl h-fit gap-y-6 px-6 py-6 rounded-xl bg-white">
            {/* FORM:SHADOW */}
            <div className="absolute inset-0 rounded-xl bg-white/[0.002] shadow-[0px_4px_16px_-2px_#061B3A0A,0px_1px_3px_0px_#061B3A05] pointer-events-none" />

            {/* HORIZONTAL BORDER */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1 pb-4 border-b-2 border-[#EFF4FF]">
              {/* HEADING 2 */}
              <h2 className="flex flex-col items-start w-full h-fit">
                <span className="w-full h-fit font-sans font-semibold text-xl leading-7 tracking-[-0.5px] text-[#061B3A]">
                  Edit Profile
                </span>
              </h2>

              {/* CONTAINER - DESCRIPTION */}
              <div className="flex flex-col items-start w-full h-fit">
                <p className="w-full h-fit font-sans font-normal text-sm leading-5 tracking-normal text-[#4D5E81]">
                  Edit your personal information and profile picture.
                </p>
              </div>
            </div>

            {/* HORIZONTAL BORDER - PROFILE PHOTO */}
            <div className="flex flex-row items-center justify-start w-full h-fit gap-x-6 pb-4 border-2 border-[#EFF4FF]">
              {/* CONTAINER */}
              <div className="flex flex-col items-start w-fit h-fit">
                {/* BACKGROUND + SHADOW */}
                <div className="flex flex-col items-start justify-start w-24 h-24 px-1 py-1 rounded-full bg-[#C6D7FF] shadow-[0px_0px_0px_4px_#EFF4FF,0px_4px_6px_-1px_#0000001A,0px_2px_4px_-2px_#0000001A]">
                  {/* PROFILE PICTURE */}
                  <div className="flex flex-row items-center justify-center w-full h-full rounded-full overflow-hidden bg-[#EFF4FF]">
                    {photoPreview && (
                      <img
                        src={photoPreview}
                        alt="Pratinjau foto profil"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* CHANGE PHOTO CONTAINER */}
              <div className="flex flex-col items-start w-fit h-fit gap-y-1">
                {/* CONTAINER - CHANGE PHOTO BUTTON */}
                <div className="flex flex-row items-center justify-start w-fit h-fit">
                  {/* LABEL - CHANGE PHOTO */}
                  <label
                    htmlFor="profilePhoto"
                    className="flex flex-row items-center justify-start w-fit h-fit gap-x-1 px-4 py-1 rounded-md bg-[#E6EEFF] cursor-pointer"
                  >
                    {/* CONTAINER - ICON */}
                    <div className="flex flex-col items-start w-fit h-fit">
                      {/* ICON - UPLOAD */}
                      <img
                        src="/upload.svg"
                        alt="Upload Photo"
                        className="w-2 h-5 scale-[1.5] -translate-x-1 shrink-0"
                      />
                    </div>

                    {/* CONTAINER - TEXT */}
                    <div className="flex flex-col items-start w-fit h-fit">
                      {/* TEXT - CHANGE PHOTO */}
                      <span className="font-sans font-bold text-sm leading-4 tracking-[0.24px] text-[#061B3A]">
                        Change Photo
                      </span>
                    </div>
                  </label>
                </div>

                {/* INPUT FILE */}
                <input
                  type="file"
                  id="profilePhoto"
                  name="profilePhoto"
                  accept="image/jpeg,image/png"
                  onChange={handlePhotoChange}
                  className="hidden"
                />

                {/* DESCRIPTION */}
                <p className="font-sans font-normal text-xs leading-[18px] tracking-normal text-[#4D5E81]">
                  JPG, PNG up to 5MB. 400×400px recommended.
                </p>
              </div>
            </div>

            {/* PERSONAL DETAILS */}
            <div className="flex flex-col items-start w-full h-fit gap-y-4">
              {/* CONTAINER */}
              <div className="flex flex-row items-center justify-between w-full h-fit pb-1">
                {/* CONTAINER */}
                <div className="flex flex-col items-start w-fit h-fit">
                  {/* HEADING 3 - PERSONAL DETAILS */}
                  <h3 className="font-sans font-semibold text-xl text-[#061B3A] leading-7 tracking-[-0.5px]">
                    Personal Details
                  </h3>
                </div>

                {/* CONTAINER - ICON */}
                <div className="flex flex-col items-start w-fit h-fit">
                  <img
                    src="/personal-details.svg"
                    alt="Personal Details"
                    className="text-[#4D5E81] w-[18.33px] h-[18.33px] shrink-0"
                  />
                </div>
              </div>

              {/* CONTAINER FULLNAME - PHONE NUMBER - DATE OF BIRTH */}
              {/* GRID - PERSONAL DETAILS */}
              <div className="grid grid-cols-2 w-full h-fit gap-x-4 gap-y-4">
                {/* FULL NAME */}
                <div className="flex flex-col items-start w-full h-fit gap-y-1 col-span-1 row-span-1">
                  {/* LABEL - FULL NAME */}
                  <label
                    htmlFor="fullName"
                    className="flex flex-col items-start w-full h-fit"
                  >
                    <span className="font-sans font-bold text-base text-[#10213B] leading-4 tracking-[0.24px]">
                      Full Name *
                    </span>
                  </label>

                  {/* INPUT */}
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your Full Name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    className="flex flex-row items-start justify-center w-90 h-9 rounded-lg px-4 bg-white border border-[#FF6B1A]/50 outline-none"
                  />
                </div>

                {/* PHONE NUMBER */}
                <div className="flex flex-col items-start w-full h-fit gap-y-1 col-span-1 row-span-1">
                  {/* LABEL - PHONE NUMBER */}
                  <label
                    htmlFor="phoneNumber"
                    className="flex flex-col items-start w-full h-fit"
                  >
                    <span className="font-sans font-bold text-base text-[#10213B] leading-4 tracking-[0.24px]">
                      Phone Number *
                    </span>
                  </label>

                  {/* CONTAINER - INPUT + ICON */}
                  <div className="relative w-full h-fit">
                    {/* INPUT - PHONE NUMBER */}
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      placeholder="Enter your phone number"
                      value={phoneNumber}
                      onChange={(event) => setPhoneNumber(event.target.value)}
                      className="w-full h-9 rounded-lg pl-4 pr-10 bg-white border border-[#FF6B1A]/50 outline-none"
                    />

                    {/* ICON */}
                    <img
                      src="/phone-number.svg"
                      alt="Phone Number"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-[13.5px] h-[13.5px] shrink-0"
                    />
                  </div>
                </div>

                {/* DATE OF BIRTH */}
                <div className="col-span-2 row-span-1 flex flex-col items-start w-full h-fit gap-y-1">
                  {/* LABEL - DATE OF BIRTH */}
                  <label
                    htmlFor="dateofBirth"
                    className="flex flex-col items-start w-full h-fit"
                  >
                    <span className="font-sans font-bold text-base text-[#10213B] leading-4 tracking-[0.24px]">
                      Date of Birth
                    </span>
                  </label>

                  {/* INPUT */}
                  <input
                    type="date"
                    id="dateofBirth"
                    name="dateofBirth"
                    value={dateOfBirth}
                    onChange={(event) => setDateOfBirth(event.target.value)}
                    className="flex flex-row items-start justify-start w-90 h-9 rounded-lg px-4 py-1 bg-white border border-[#FF6B1A]/50 outline-none"
                  />
                </div>
              </div>

              {/* HORIZONTAL BORDER - ACCOUNT INFORMATION */}
              <div className="flex flex-col items-start w-full h-fit gap-y-4 pt-4 border-2 border-[#EFF4FF]">
                {/* CONTAINER */}
                <div className="flex flex-row items-center justify-start w-full h-fit pb-1">
                  {/* CONTAINER */}
                  <div className="flex flex-col items-start w-full h-fit">
                    <span className="w-full h-fit font-sans font-semibold text-xl text-[#061B3A] leading-7 tracking-[-0.5px]">
                      Account Information
                    </span>
                  </div>
                </div>

                {/* CONTAINER USERNAME - EMAIL ADDRESS - ROLE - REFERRAL CODE */}
                {/* GRID - ACCOUNT INFORMATION */}
                <div className="grid grid-cols-2 w-full h-fit gap-x-4 gap-y-4">
                  {/* USERNAME */}
                  <div className="flex flex-col items-start w-full h-fit gap-y-1 col-span-2 row-span-1">
                    {/* LABEL - USERNAME */}
                    <label
                      htmlFor="username"
                      className="flex flex-col items-start w-full h-fit"
                    >
                      <span className="font-sans font-bold text-base text-[#10213B] leading-4 tracking-[0.24px]">
                        Username *
                      </span>
                    </label>

                    {/* INPUT - USERNAME */}
                    <input
                      type="text"
                      id="username"
                      name="username"
                      value={isChecked ? username : ''}
                      readOnly
                      placeholder={isChecked ? 'Belum tersedia' : 'Memuat data...'}
                      className="w-full h-9 rounded-lg px-4 bg-[#F1F5F9] border border-[#E2E8F0] outline-none"
                    />
                  </div>

                  {/* EMAIL ADDRESS */}
                  <div className="flex flex-col items-start w-full h-fit gap-y-1 col-span-1 row-span-1">
                    {/* LABEL - EMAIL ADDRESS */}
                    <label
                      htmlFor="email"
                      className="flex flex-col items-start w-full h-fit"
                    >
                      <span className="font-sans font-bold text-base text-[#10213B] leading-4 tracking-[0.24px]">
                        Email Address *
                      </span>
                    </label>

                    {/* INPUT - EMAIL ADDRESS */}
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={isChecked ? email : ''}
                      readOnly
                      placeholder={isChecked ? 'Belum tersedia' : 'Memuat data...'}
                      className="w-full h-9 rounded-lg px-4 bg-[#F1F5F9] border border-[#E2E8F0] outline-none"
                    />
                  </div>

                  {/* ROLE */}
                  <div className="flex flex-col items-start w-full h-fit gap-y-1 col-span-1 row-span-1">
                    {/* LABEL - ROLE */}
                    <div className="flex flex-col items-start w-full h-fit">
                      <span className="font-sans font-bold text-base text-[#10213B] leading-4 tracking-[0.24px]">
                        Role
                      </span>
                    </div>

                    {/* CONTAINER CUSTOMER */}
                    <div className="flex flex-row items-center justify-start w-full h-10">
                      {/* BACKGROUND + BORDER */}
                      <div className="flex flex-row items-center justify-between w-full h-full px-4 py-2 rounded-md bg-[#F1F5F9] border border-[#E2E8F0]">
                        {/* CONTAINER - STATUS CUSTOMER */}
                        <div className="flex flex-row items-center justify-start w-fit h-fit gap-x-2">
                          {/* BACKGROUND - ORANGE DOT */}
                          <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-[#FF6B1A]" />

                          {/* TEXT - ROLE */}
                          <div className="flex flex-col items-start w-fit h-fit">
                            <span className="font-sans font-bold text-sm text-[#10213B]">
                              {isChecked ? role : ''}
                            </span>
                          </div>
                        </div>

                        {/* CONTAINER - READ ONLY */}
                        <div className="flex flex-col items-start w-fit h-fit">
                          {/* TEXT - READ ONLY */}
                          <span className="font-sans font-semibold text-sm leading-4 tracking-[0.6px] text-[#94A3B8]">
                            READ-ONLY
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* REFERRAL CODE */}
                  <div className="flex flex-col items-start w-full h-fit gap-y-1 col-span-2 row-span-1">
                    {/* LABEL - REFERRAL CODE */}
                    <label
                      htmlFor="referralCode"
                      className="flex flex-row items-center justify-between w-full h-fit"
                    >
                      <span className="w-fit h-fit font-sans font-bold text-base text-[#10213B] leading-4 tracking-[0.24px]">
                        Referral Code
                      </span>

                      {/* CONTAINER - PERMANENT CODE */}
                      <div className="flex flex-col items-start w-fit h-fit">
                        <span className="font-sans font-normal text-base text-[#10213B] leading-4 tracking-[0.24px]">
                          Permanent Code
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* CONTAINER - REFERRAL CODE JOVLEN + COPY */}
                <div className="flex flex-row items-center justify-start w-full h-fit gap-x-2">
                  {/* CONTAINER */}
                  <div className="relative flex-1 min-w-0 h-fit">
                    {/* INPUT - REFERRAL CODE */}
                    <input
                      type="text"
                      id="referralCode"
                      name="referralCode"
                      value=""
                      placeholder="Belum tersedia"
                      readOnly
                      className="w-full h-fit px-4 py-2 pr-10 rounded-md font-bold bg-[#F1F5F9] border border-[#E2E8F0] outline-none"
                    />

                    {/* ICON */}
                    <img
                      src="/padlock.svg"
                      alt=""
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-[13.5px] h-[13.5px] shrink-0"
                    />
                  </div>

                  {/* COPY BUTTON */}
                  <button
                    type="button"
                    onClick={() => toast.info('Referral code belum tersedia dari API.')}
                    className="flex flex-row items-center justify-start w-fit h-fit gap-x-1.5 px-4 py-2 rounded-md bg-[#F1F5F9] border border-[#E2E8F0] cursor-pointer"
                  >
                    {/* CONTAINER - ICON */}
                    <div className="flex flex-col items-center justify-start w-fit h-fit">
                      {/* ICON - COPY */}
                      <img
                        src="/copy.svg"
                        alt=""
                        className="w-[11.33px] h-[11.33px] shrink-0"
                      />
                    </div>

                    {/* CONTAINER - TEXT */}
                    <div className="flex flex-col items-center justify-start w-fit h-fit">
                      {/* TEXT - COPY */}
                      <span className="font-sans font-semibold text-sm leading-4 tracking-[0.24px] text-[#334155]">
                        Copy
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* HORIZONTAL BORDER - SAVE CHANGES */}
              <div className="flex flex-row items-start justify-end w-full h-fit pt-2 border-2 border-[#EFF4FF]">
                {/* BUTTON - SAVE CHANGES */}
                <button
                  type="button"
                  onClick={() => setIsConfirmSaveOpen(true)}
                  className="flex flex-row items-center justify-center w-fit h-fit gap-x-1 px-10 py-2 rounded-full bg-[#FF6B1A] shadow-[0px_4px_6px_-1px_#0000001A,0px_2px_4px_-2px_#0000001A] cursor-pointer"
                >
                  {/* CONTAINER - ICON */}
                  <div className="flex flex-col items-center justify-start w-fit h-fit">
                    {/* ICON - SAVE CHANGES */}
                    <img
                      src="/save-changes.svg"
                      alt=""
                      className="w-[13.5px] h-[13.5px] shrink-0"
                    />
                  </div>

                  {/* CONTAINER - TEXT */}
                  <div className="flex flex-col items-center justify-start w-fit h-fit">
                    {/* TEXT - SAVE CHANGES */}
                    <span className="font-sans font-semibold text-sm leading-5 tracking-[0.14px] text-white">
                      Save Changes
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CONFIRMATION DIALOG MODAL OVERLAY */}
        {isConfirmSaveOpen && (
          <div className="fixed inset-0 z-50 flex flex-row items-center justify-center bg-[#061B3A]/50 backdrop-blur-xs">
            {/* BACKGROUND + BORDER */}
            <div className="relative flex flex-col items-center justify-start w-md h-51 gap-y-0 px-10 pl-6 pr-6 pt-10 pb-6 rounded-2xl bg-white border border-[#EFF4FF]">
              {/* OVERLAY + SHADOW */}
              <div className="absolute inset-0 rounded-2xl shadow-[0px_20px_30px_-6px_#061B3A1F,0px_8px_12px_-4px_#061B3A0F] pointer-events-none" />

              {/* HEADING 3 : MARGIN */}
              <div className="flex flex-col items-center w-fit h-fit pb-1">
                {/* HEADING 3 */}
                <h3 className="flex flex-col items-center justify-start w-fit h-fit font-sans font-bold text-xl leading-7 tracking-[-0.5px] text-[#061B3A] text-center">
                  Confirm Save
                </h3>
              </div>

              {/* MARGIN */}
              <div className="flex flex-col items-start w-fit h-fit pb-6">
                {/* CONTAINER */}
                <div className="flex flex-col items-center justify-start w-fit h-fit pl-3.5 pr-3.5">
                  {/* TEXT */}
                  <p className="w-fit h-fit font-sans font-normal text-sm leading-5 tracking-normal text-[#4D5E81] text-center">
                    Are you sure you want to save the changes to your profile?
                  </p>
                </div>
              </div>

              {/* BUTTON - CLOSE MODAL */}
              <button
                type="button"
                onClick={() => setIsConfirmSaveOpen(false)}
                className="absolute top-[17px] right-[17px] flex flex-row items-center justify-center w-8 h-8 rounded-full cursor-pointer"
              >
                {/* CONTAINER */}
                <div className="flex flex-col items-center justify-start w-fit h-fit">
                  {/* ICON */}
                  <img
                    src="/close.svg"
                    alt=""
                    className="w-[11.67px] h-[11.67px] shrink-0"
                  />
                </div>
              </button>

              {/* CONTAINER - BUTTON ACTIONS */}
              <div className="flex flex-row items-start justify-center w-full h-fit gap-x-2 pt-1">
                {/* BUTTON - CANCEL */}
                <button
                  type="button"
                  onClick={() => setIsConfirmSaveOpen(false)}
                  className="flex flex-col items-center justify-center flex-1 h-[38px] px-4 py-2 rounded-xl border border-[#EFF4FF] bg-white cursor-pointer"
                >
                  {/* TEXT */}
                  <span className="w-fit h-fit font-sans font-semibold text-sm leading-5 tracking-[0.14px] text-[#061B3A]">
                    Cancel
                  </span>
                </button>

                {/* BUTTON - CONFIRM SAVE */}
                <button
                  type="button"
                  onClick={handleConfirmSave}
                  className="flex flex-row items-center justify-center h-[38px] gap-x-1.5 px-4 py-2.25 rounded-xl bg-[#FF6B1A] shadow-[0px_4px_6px_-1px_#0000001A,0px_2px_4px_-2px_#0000001A] cursor-pointer"
                >
                  {/* CONTAINER - ICON */}
                  <div className="flex flex-col items-center justify-start w-fit h-fit">
                    {/* ICON - CHECK */}
                    <img
                      src="/check.svg"
                      alt=""
                      className="w-[12.23px] h-[9.02px] scale-[1.5] shrink-0"
                    />
                  </div>

                  {/* CONTAINER - TEXT */}
                  <div className="flex flex-col items-center justify-start w-fit h-fit">
                    {/* TEXT */}
                    <span className="w-fit h-fit font-sans font-semibold text-sm leading-5 tracking-[0.14px] text-white">
                      Confirm Save
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
