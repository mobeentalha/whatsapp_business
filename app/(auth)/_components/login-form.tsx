"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { BackImg } from "@/app/images";
import { authenticateUser, getDashboardPath, sessionKey } from "@/app/lib/auth";

type LoginState = {
  username: string;
  password: string;
};

const initialState: LoginState = {
  username: "",
  password: "",
};

export default function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<LoginState>(initialState);
  const [error, setError] = useState("");

  function updateField(field: keyof LoginState, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const matchedUser = authenticateUser(values.username, values.password);

    if (!matchedUser) {
      setError("Invalid username or password. Try the demo credentials below.");
      return;
    }

    sessionStorage.setItem(
      sessionKey,
      JSON.stringify({
        username: matchedUser.username,
        role: matchedUser.role,
        displayName: matchedUser.displayName,
      }),
    );

    router.replace(getDashboardPath(matchedUser.role));
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-850 text-white">
      <Image
        src={BackImg}
        alt="Workspace background"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),linear-gradient(135deg,rgba(9,16,30,0.92),rgba(3,7,18,0.72))]" />

      <div className="relative z-10 grid min-h-screen items-center px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <section className="mx-auto flex w-full max-w-2xl flex-col gap-8 text-white">
          <div className="space-y-4">
            <span className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
              WhatsApp Business Panels
            </span>
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
              Secure access for admin and employee workflows.
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-slate-200 md:text-base">
              Sign in with the demo credentials to jump into the right
              dashboard. Admin and employee views each get their own sidebar,
              layout, and quick actions.
            </p>
          </div>

          {/* <div className="grid gap-4 sm:grid-cols-2">
            {userAccounts.map((account) => (
              <article
                key={account.username}
                className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-300">
                      {account.role}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold">
                      {account.displayName}
                    </h2>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-sm font-medium text-emerald-100">
                    {account.role === "admin" ? "Admin panel" : "Employee panel"}
                  </div>
                </div>

                <dl className="mt-6 space-y-3 text-sm text-slate-200">
                  <div className="flex items-center justify-between gap-4">
                    <dt>Username</dt>
                    <dd className="font-semibold text-white">{account.username}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt>Password</dt>
                    <dd className="font-semibold text-white">{account.password}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div> */}
        </section>

        <section className="mx-auto w-full max-w-lg lg:justify-self-end">
          <div className="rounded-4xl border border-white/10 bg-slate-950/70 p-6 shadow-[0_20px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:p-8">
            <div className="mb-8 space-y-2 text-center">
              <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">
                Login
              </p>
              <h2 className="text-3xl font-semibold">Welcome back</h2>
              <p className="text-sm text-slate-300">
                Enter your demo credentials to continue.
              </p>
            </div>

            <form
              className="space-y-5"
              autoComplete="off"
              onSubmit={handleSubmit}
            >
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">
                  Username
                </span>
                <input
                  id="username"
                  name="whatsapp-business-username"
                  type="text"
                  value={values.username}
                  placeholder="Enter Username"
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:bg-white/10"
                  onChange={(event) =>
                    updateField("username", event.target.value)
                  }
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">
                  Password
                </span>
                <input
                  id="password"
                  name="whatsapp-business-password"
                  type="password"
                  value={values.password}
                  placeholder="Enter Password"
                  autoComplete="new-password"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:bg-white/10"
                  onChange={(event) =>
                    updateField("password", event.target.value)
                  }
                />
              </label>

              {error ? (
                <p className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-400 px-4 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 active:scale-[0.99]"
              >
                Sign in
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
