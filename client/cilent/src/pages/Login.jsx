import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();
        setSubmitting(true);
        setError("");

        try {

            const response = await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            navigate("/");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Login failed"
            );
        } finally {
            setSubmitting(false);

        }

    };

    return (

        <section className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-[#dce4d9] bg-white shadow-[0_16px_48px_rgba(27,52,43,0.08)] md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex min-h-56 flex-col justify-between bg-[#18372f] p-7 text-white sm:p-9">
                <span className="grid size-11 place-items-center rounded-xl bg-[#d7ee8b] font-serif text-xl font-bold text-[#18372f]">S</span>
                <div className="mt-8">
                    <p className="text-xs font-bold uppercase text-[#d7ee8b]">Welcome back</p>
                    <h1 className="mt-3 font-serif text-3xl font-semibold">Pick up where your curiosity left off.</h1>
                </div>
            </div>
            <div className="p-7 sm:p-10">
                <h2 className="font-serif text-2xl font-semibold text-[#18372f]">Log in</h2>
                <p className="mt-2 text-sm text-[#66716b]">Access your notes and study sessions.</p>
                {error && <p role="alert" className="mt-5 rounded-xl border border-[#f1c7bb] bg-[#fff0eb] px-4 py-3 text-sm text-[#913f30]">{error}</p>}
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <label htmlFor="login-email" className="block text-sm font-semibold text-[#30433a]">Email
                        <input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-2 block w-full rounded-xl border border-[#cbd6ca] bg-[#fbfcfa] px-4 py-3 font-normal outline-none transition focus:border-[#28634d] focus:ring-4 focus:ring-[#28634d]/10" />
                    </label>
                    <label htmlFor="login-password" className="block text-sm font-semibold text-[#30433a]">Password
                        <input id="login-password" type="password" autoComplete="current-password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-2 block w-full rounded-xl border border-[#cbd6ca] bg-[#fbfcfa] px-4 py-3 font-normal outline-none transition focus:border-[#28634d] focus:ring-4 focus:ring-[#28634d]/10" />
                    </label>
                    <button type="submit" disabled={submitting} className="w-full rounded-xl bg-[#28634d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#18372f] disabled:cursor-wait disabled:opacity-60">{submitting ? "Signing in..." : "Log in"}</button>
                </form>
                <p className="mt-6 text-sm text-[#66716b]">New to Study Buddy? <Link className="font-semibold text-[#28634d] underline underline-offset-4" to="/register">Create an account</Link></p>
            </div>
        </section>

    );

}

export default Login;