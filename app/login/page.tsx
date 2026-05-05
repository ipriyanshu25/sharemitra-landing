"use client";

import Link from "next/link";
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

export default function LoginPage() {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    async function handleGoogleLogin(): Promise<void> {
        try {
            setLoading(true);
            setError("");

            const result = await signInWithPopup(auth, googleProvider);

            console.log("Signed in user:", {
                uid: result.user.uid,
                email: result.user.email,
                displayName: result.user.displayName,
            });

            window.location.assign("https://mhd.sharemitra.com/user/dashboard");
        } catch (err: unknown) {
            const message =
                err instanceof Error ? err.message : "Login failed. Please try again.";

            setError(message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="grid min-h-screen place-items-center bg-emerald-50 px-6 py-12">
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-2xl shadow-slate-200 sm:p-10">
                <Link
                    href="/"
                    className="mx-auto mb-8 flex items-center justify-center gap-2 font-black text-emerald-500"
                >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500 text-sm text-white">
                        S
                    </span>
                    Sharemitra
                </Link>

                <h1 className="text-3xl font-black tracking-tight text-slate-950">
                    Connect your account securely
                </h1>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                    Sign in with Google to continue. Sharemitra uses authorized access
                    only for verification and does not perform actions on your behalf.
                </p>

                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-extrabold text-slate-700 shadow-lg shadow-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 cursor-pointer"
                >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white">
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 533.5 544.3"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path
                                fill="#4285F4"
                                d="M533.5 278.4c0-18.5-1.5-37-4.7-55.2H272.1v104.5h147.1c-6.4 33.7-25.6 62.3-54.6 81.5v67h88.3c51.7-47.6 80.6-117.8 80.6-197.8z"
                            />
                            <path
                                fill="#34A853"
                                d="M272.1 544.3c73.8 0 135.8-24.3 181.1-66.1l-88.3-67c-24.5 16.5-56.1 26.2-92.8 26.2-71.3 0-131.7-48.1-153.3-112.8H27.7v69.1c45.2 89.9 138.3 150.6 244.4 150.6z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M118.8 324.6c-11.4-33.7-11.4-70.1 0-103.8v-69.1H27.7c-38.5 76.7-38.5 167.3 0 244l91.1-71.1z"
                            />
                            <path
                                fill="#EA4335"
                                d="M272.1 107.9c39.9-.6 78.3 14.4 107.4 41.8l80.3-80.3C409 21.8 341.6-4.2 272.1.3 166 0 72.9 60.7 27.7 150.6l91.1 70.2c21.6-64.7 82-112.9 153.3-112.9z"
                            />
                        </svg>
                    </span>

                    <span>{loading ? "Connecting..." : "Continue with Google"}</span>
                </button>

                {error ? (
                    <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                        {error}
                    </p>
                ) : null}

                <p className="mt-6 text-xs leading-6 text-slate-500">
                    By continuing, you agree to our{" "}
                    <Link
                        href="/terms-and-conditions"
                        className="font-bold text-slate-950 underline"
                    >
                        Terms
                    </Link>{" "}
                    and{" "}
                    <Link
                        href="/privacy-policy"
                        className="font-bold text-slate-950 underline"
                    >
                        Privacy Policy
                    </Link>
                    .
                </p>
            </div>
        </main>
    );
}