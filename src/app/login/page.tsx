"use client";

import LeadButton from "@/components/common/LeadButton";
import LeadInput from "@/components/common/LeadInput";
import { setToken } from "@/lib/auth";
import { loginRequest } from "@/services/auth.service";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    if (!email.includes("@")) {
      setError("Invalid email format");
      return;
    }

    try {
      const data = await loginRequest(email, password);
      setToken(data.token);
      router.push("/dashboard");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message =
          err.response?.data?.message ||
          (err.response?.status === 401
            ? "Invalid email or password"
            : "Something went wrong");

        setError(message);
      } else {
        setError("Unexpected error occurred");
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded bg-white p-6 shadow"
      >
        <h1 className="mb-4 text-xl font-bold">Login</h1>

        {error && (
          <div className="mb-3 rounded bg-red-100 p-2 text-red-600">
            {error}
          </div>
        )}

        <LeadInput
          className="mb-3 w-full rounded border p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <LeadInput
          type="password"
          className="mb-4 w-full rounded border p-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <LeadButton
          type="submit"
          className="w-full rounded bg-blue-600 p-2 text-white hover:bg-blue-700"
        >
          Login
        </LeadButton>
      </form>
    </div>
  );
}
