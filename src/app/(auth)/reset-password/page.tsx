
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { axiosInstance } from "@/lib/axios-instance.lib";

type ResetPasswordPayload = {
  token: string;
  newPassword: string;
  confirmPassword: string;
};

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token") ?? "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: ResetPasswordPayload) => {
      const response = await axiosInstance.post(
        "/api/v1/auth/reset-password",
        data,
      );

      return response.data;
    },
    onSuccess: () => {
      toast.success("Password reset successfully.");

      setNewPassword("");
      setConfirmPassword("");

      router.replace("/login");
    },
    onError: (error) => {
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message ??
            "Failed to reset password.",
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!token) {
      toast.error("Reset token is missing. Please request a new link.");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    if (
      !/[A-Z]/.test(newPassword) ||
      !/[a-z]/.test(newPassword) ||
      !/[0-9]/.test(newPassword) ||
      !/[^A-Za-z0-9]/.test(newPassword)
    ) {
      toast.error(
        "Password must contain uppercase, lowercase, number, and special character.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    mutate({
      token,
      newPassword,
      confirmPassword,
    });
  };

  return (
    <div className="flex flex-row items-center justify-center w-full min-h-screen px-4 py-6 sm:px-6 sm:py-8 lg:py-6 bg-[#F8FAFC]">
      <div className="relative flex flex-col items-start w-full max-w-[400px] h-fit gap-y-8 px-4 py-6 sm:px-5 rounded-2xl bg-white border border-[#E2E8F0]/90">
        <div className="absolute inset-0 rounded-2xl bg-white/[0.002] shadow-[0px_4px_24px_-4px_#0F172A0F] pointer-events-none" />

        <header className="relative flex flex-col items-start w-full h-fit gap-y-[7px]">
          <h1 className="flex flex-col items-start w-full h-fit">
            <span className="w-full h-fit font-inter font-bold text-[26px] leading-8 tracking-[-0.65px] text-[#172554]">
              Reset Your Password
            </span>
          </h1>

          <div className="flex flex-col items-start w-full h-fit pb-[0.75px]">
            <p className="w-full h-fit font-inter font-normal text-sm leading-[22.8px] tracking-normal text-[#64748B]">
              Enter your new password below.
            </p>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="relative flex flex-col items-start w-full h-fit gap-y-5"
        >
          {!token && (
            <p className="w-full rounded-lg bg-red-50 p-3 text-xs text-red-600">
              Invalid reset link. Please request a new password reset link.
            </p>
          )}

          <div className="flex flex-col items-start w-full h-fit">
            <label
              htmlFor="newPassword"
              className="flex flex-col w-full h-fit"
            >
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                New Password
              </span>
            </label>

            <div className="relative flex flex-col items-start w-full h-fit py-2">
              <input
                type={showNewPassword ? "text" : "password"}
                id="newPassword"
                name="newPassword"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                placeholder="Enter your new password"
                autoComplete="new-password"
                required
                disabled={isPending || !token}
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-11 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none focus:border-[#E85D2A]"
              />

              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                aria-label={
                  showNewPassword ? "Hide password" : "Show password"
                }
                className="absolute right-0 top-3 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
              >
                {showNewPassword ? (
                  <EyeOff size={16} className="text-[#172554]" />
                ) : (
                  <Eye size={16} className="text-[#172554]" />
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start w-full h-fit">
            <label
              htmlFor="confirmPassword"
              className="flex flex-col w-full h-fit"
            >
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Confirm Your New Password
              </span>
            </label>

            <div className="relative flex flex-col items-start w-full h-fit py-2">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                placeholder="Confirm your new password"
                autoComplete="new-password"
                required
                disabled={isPending || !token}
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-11 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none focus:border-[#E85D2A]"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-0 top-3 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
              >
                {showConfirmPassword ? (
                  <EyeOff size={16} className="text-[#172554]" />
                ) : (
                  <Eye size={16} className="text-[#172554]" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending || !token}
            className="flex flex-row items-center justify-center w-full h-11 pt-[11.5px] pb-[12.5px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span className="w-fit h-fit font-inter font-semibold text-sm text-white leading-5 tracking-normal">
              {isPending ? "Resetting..." : "Reset Password"}
            </span>
          </button>

          <div className="flex flex-col items-center justify-start w-full h-fit gap-0 pt-[6.5px] pb-px">
            <Link
              href="/login"
              className="font-inter font-medium text-sm text-[#475569] leading-5 tracking-normal"
            >
              ← Back to Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
