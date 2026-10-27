
import {
  UserRound,
  Camera,
  Upload,
} from 'lucide-react';

export default function ProfilePhoto() {
  return (
    <>
      {/* Profile Photo */}
      <div className="flex items-center gap-4 border-b border-[#E7ECF7] py-5">
        <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border-4 border-[#E9F0FF] bg-[#F0F4FF]">
          <UserRound
            size={32}
            className="text-[#52688C]"
          />

          <button
            type="button"
            aria-label="Change profile photo"
            className="absolute -bottom-1 -right-1 rounded-full bg-[#FF650F] p-1.5 text-white shadow"
          >
            <Camera size={13} />
          </button>
        </div>

        <div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-md bg-[#E8EEFF] px-3 py-2 text-[11px] font-semibold text-[#18345D]"
          >
            <Upload size={12} />
            Change Photo
          </button>

          <p className="mt-1 text-[10px] text-[#7183A1]">
            JPG, PNG up to 5MB. 400×400px recommended.
          </p>
        </div>
      </div>
    </>
  );
}
