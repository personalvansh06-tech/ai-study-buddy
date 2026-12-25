import { useState, useEffect } from "react";

import {
    useParams,
    useNavigate
} from "react-router-dom";

import api from "../services/api";

function EditNote() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let isCurrent = true;
        const fetchNote = async () => {
            try {
                const response = await api.get(`/notes/${id}`);
                if (isCurrent) {
                    const note = response.data.data;
                    setTitle(note.title);
                    setContent(note.content);
                }
            } catch (requestError) {
                if (isCurrent) setError(requestError.response?.data?.message || "Unable to load this note.");
            } finally {
                if (isCurrent) setLoading(false);
            }
        };
        fetchNote();
        return () => { isCurrent = false; };
    }, [id]);

    const handleUpdate = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        try {
            await api.put(`/notes/${id}`, {
                title,
                content
            });
            navigate("/notes");
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Unable to update this note.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p className="rounded-2xl border border-[#dce4d9] bg-white px-6 py-10 text-center text-[#66716b]">Loading note...</p>;

    return (
        <section className="mx-auto max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase text-[#67814a]">Refine your thinking</p>
            <h1 className="font-serif text-4xl font-semibold text-[#18372f]">Edit note</h1>
            <form onSubmit={handleUpdate} className="mt-8 space-y-5 rounded-2xl border border-[#dce4d9] bg-white p-6 shadow-[0_8px_24px_rgba(27,52,43,0.04)] sm:p-8">
                <label className="block text-sm font-semibold text-[#30433a]" htmlFor="note-title">
                    Title
                    <input id="note-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Note title" maxLength={120} required className="mt-2 block w-full rounded-xl border border-[#cbd6ca] bg-[#fbfcfa] px-4 py-3 font-normal outline-none transition focus:border-[#28634d] focus:ring-4 focus:ring-[#28634d]/10" />
                </label>
                <label className="block text-sm font-semibold text-[#30433a]" htmlFor="note-content">
                    Note
                    <textarea id="note-content" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Note content" required className="mt-2 block min-h-52 w-full resize-y rounded-xl border border-[#cbd6ca] bg-[#fbfcfa] px-4 py-3 font-normal leading-6 outline-none transition focus:border-[#28634d] focus:ring-4 focus:ring-[#28634d]/10" />
                </label>
                {error && <p role="alert" className="rounded-xl border border-[#f1c7bb] bg-[#fff0eb] px-4 py-3 text-sm text-[#913f30]">{error}</p>}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button className="rounded-xl bg-[#28634d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#18372f] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
                    <button className="rounded-xl px-4 py-3 text-sm font-semibold text-[#58645e] hover:bg-[#f2f5ef]" type="button" onClick={() => navigate("/notes")}>Cancel</button>
                </div>
            </form>
        </section>
    );
}

export default EditNote;