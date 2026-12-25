import { useState } from "react";
import api from "../services/api";

function AIChat() {

    const [prompt, setPrompt] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSend = async (e) => {

        e.preventDefault();

        if (!prompt.trim() || loading) return;

        const userMessage = prompt;

        setMessages((previous) => [
            ...previous,
            {
                role: "user",
                text: userMessage
            }
        ]);

        setPrompt("");
        setLoading(true);

        try {

            const response = await api.post(
                "/ai/chat",
                {
                    prompt: userMessage
                }
            );

            setMessages((previous) => [
                ...previous,
                {
                    role: "ai",
                    text: response.data.response
                }
            ]);

        } catch (requestError) {

            setMessages((previous) => [
                ...previous,
                {
                    role: "ai",
                    text: requestError.response?.data?.message || "Sorry, something went wrong. Please try again."
                }
            ]);

        } finally {

            setLoading(false);

        }

    };

    return (

        <section className="mx-auto max-w-4xl">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="mb-2 text-xs font-bold uppercase text-[#67814a]">Study companion</p>
                    <h1 className="font-serif text-4xl font-semibold text-[#18372f]">AI tutor</h1>
                    <p className="mt-2 text-sm text-[#66716b]">Ask for an explanation, example, or quick quiz.</p>
                </div>
                <span className="rounded-full border border-[#dce4d9] bg-white px-3 py-1.5 text-xs font-semibold text-[#49622a]">Gemini</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#dce4d9] bg-white shadow-[0_8px_24px_rgba(27,52,43,0.04)]">
                <div role="log" aria-live="polite" aria-label="Chat messages" className="flex min-h-[360px] max-h-[58vh] flex-col gap-5 overflow-y-auto p-5 sm:p-7">
                    {messages.length === 0 ? (
                        <div className="m-auto max-w-md py-10 text-center">
                            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#edf4d8] font-serif text-xl font-semibold text-[#49622a]">A</span>
                            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#18372f]">What are you studying?</h2>
                            <p className="mt-2 text-sm leading-6 text-[#66716b]">Start with a topic or choose a prompt to get moving.</p>
                            <div className="mt-5 flex flex-wrap justify-center gap-2">
                                {["Explain a tricky idea simply", "Give me a quick quiz", "Show me a worked example"].map((suggestion) => (
                                    <button key={suggestion} type="button" onClick={() => setPrompt(suggestion)} className="rounded-full border border-[#dce4d9] px-3 py-2 text-xs font-medium text-[#40574b] transition hover:border-[#8aa88c] hover:bg-[#f2f5ef]">{suggestion}</button>
                                ))}
                            </div>
                        </div>
                    ) : messages.map((message, index) => (
                        <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                            <div className={`max-w-[88%] rounded-2xl px-4 py-3 sm:max-w-[75%] ${message.role === "user" ? "rounded-br-md bg-[#28634d] text-white" : "rounded-bl-md bg-[#f2f5ef] text-[#273b31]"}`}>
                                <p className={`mb-1 text-[11px] font-bold uppercase ${message.role === "user" ? "text-white/65" : "text-[#67814a]"}`}>{message.role === "user" ? "You" : "Gemini"}</p>
                                <p className="whitespace-pre-wrap text-sm leading-6">{message.text}</p>
                            </div>
                        </div>
                    ))}
                    {loading && <p className="text-sm text-[#66716b]" role="status">Gemini is thinking...</p>}
                </div>
                <form onSubmit={handleSend} className="flex items-center gap-3 border-t border-[#e7ece5] bg-[#fbfcfa] p-4 sm:p-5">
                    <label className="sr-only" htmlFor="chat-prompt">Message your AI tutor</label>
                    <input id="chat-prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask about a topic..." disabled={loading} className="min-w-0 flex-1 rounded-xl border border-[#cbd6ca] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#8a958e] focus:border-[#28634d] focus:ring-4 focus:ring-[#28634d]/10 disabled:opacity-60" />
                    <button type="submit" disabled={loading || !prompt.trim()} aria-label="Send message" className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#28634d] text-xl text-white transition hover:bg-[#18372f] disabled:cursor-not-allowed disabled:opacity-40">↑</button>
                </form>
            </div>
        </section>

    );

}

export default AIChat;