import { Link } from "react-router-dom";

function NoteCard({ note, onDelete, isDeleting }) {
    return (
        <article className="flex min-h-56 flex-col rounded-2xl border border-[#dce4d9] bg-white p-6 shadow-[0_8px_24px_rgba(27,52,43,0.04)]">
            <div className="mb-5 flex items-start justify-between gap-4">
                <span className="rounded-full bg-[#edf4d8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#49622a]">Study note</span>
                <span aria-hidden="true" className="text-xl leading-none text-[#e98760]">✳</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold leading-tight text-[#18372f]">{note.title}</h2>
            <p className="mt-3 flex-1 whitespace-pre-wrap text-sm leading-6 text-[#58645e]">{note.content}</p>
            <div className="mt-6 flex items-center justify-between border-t border-[#edf0eb] pt-4">
                <Link className="text-sm font-semibold text-[#28634d] hover:text-[#173c2e]" to={`/edit-note/${note._id}`}>Edit note <span aria-hidden="true">→</span></Link>
                <button className="rounded-lg px-3 py-2 text-sm font-medium text-[#a14635] transition hover:bg-[#fff0eb] disabled:cursor-wait disabled:opacity-50" type="button" onClick={() => onDelete(note._id)} disabled={isDeleting}>
                    {isDeleting ? "Deleting..." : "Delete"}
                </button>
            </div>
        </article>
    );

}

export default NoteCard;