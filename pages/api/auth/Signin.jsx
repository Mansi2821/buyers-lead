"use client";

import { getCsrfToken, signIn } from "next-auth/react";
import { useState } from "react";

export default function SignIn({ csrfToken }) {
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;

    const res = await signIn("credentials", {
      redirect: false,
      username,
      password,
    });

    if (res.error) setError("Invalid credentials");
    if (res.ok) window.location.href = "/admin";
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Sign In</h2>
        {error && <p className="text-red-600 mb-4">{error}</p>}
        <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
        <input name="username" placeholder="Username" className="w-full p-3 mb-4 border rounded" required />
        <input name="password" type="password" placeholder="Password" className="w-full p-3 mb-4 border rounded" required />
        <button type="submit" className="w-full bg-pink-500 text-white p-3 rounded hover:bg-pink-600">Sign In</button>
      </form>
    </div>
  );
}

export async function getServerSideProps(context) {
  return {
    props: {
      csrfToken: await getCsrfToken(context),
    },
  };
}
