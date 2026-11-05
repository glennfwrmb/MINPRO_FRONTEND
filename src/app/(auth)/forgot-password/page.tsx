
"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { axiosInstance } from "@/lib/axios-instance.lib";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: async (email: string) => {
      const response = await axiosInstance.post(
        "/api/v1/auth/forgot-password",
        { email },
      );

      return response.data;
    },
    onSuccess: () => {
      toast.success(
        "If the email is registered, a password reset link will be sent.",
      );
      setEmail("");
    },
    onError: (error) => {
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message ??
            "Failed to send reset link.",
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      toast.error("Email address is required.");
      return;
    }

    mutate(email.trim());
  };

  return (
    <div className="flex flex-row items-center justify-center w-full min-h-screen px-4 py-6 sm:px-6 sm:py-8 lg:py-6 bg-[#F8FAFC]">
      <div className="relative flex flex-col items-start w-full max-w-[400px] h-fit gap-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9 rounded-2xl bg-white border border-[#E2E8F0]/90">
        <div className="absolute inset-0 rounded-2xl bg-white/[0.002] shadow-[0px_4px_24px_-4px_#0F172A0F] pointer-events-none" />

        <header className="relative flex flex-col items-center w-full h-fit gap-y-2">
          <h1 className="flex flex-col items-center w-full h-fit">
            <span className="w-full h-fit font-inter font-bold text-[22px] leading-8 tracking-[-0.65px] text-[#172554] text-center">
              Forgot Password?
            </span>
          </h1>

          <div className="flex flex-col items-center w-full h-fit">
            <p className="w-full h-fit font-inter font-normal text-sm leading-[22.8px] tracking-normal text-[#64748B] text-center">
              Enter your email address and we'll send you a link to reset your password.
            </p>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="relative flex flex-col items-start w-full h-fit gap-y-5"
        >
          <div className="flex flex-col items-start w-full h-fit">
            <label htmlFor="email" className="flex flex-col w-full h-fit">
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Email Address
              </span>
            </label>

            <div className="flex flex-col items-start w-full h-fit py-2">
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your registered email address"
                autoComplete="email"
                required
                disabled={isPending}
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-3.5 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none focus:border-[#E85D2A]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="flex flex-row items-center justify-center w-full h-11 pt-[11.5px] pb-[12.5px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span className="w-fit h-fit font-inter font-semibold text-sm text-white leading-5 tracking-normal">
              {isPending ? "Sending..." : "Send Reset Link"}
            </span>
          </button>

          <div className="flex flex-row items-center justify-center w-full h-fit pt-[6.5px] pb-px">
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
