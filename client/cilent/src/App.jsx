import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    NavLink
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Note from "./pages/Note";
import CreateNote from "./pages/CreateNote";
import EditNote from "./pages/EditNote";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AiChat from "./pages/AiChat";

function App() {

    return (
        <BrowserRouter>
            <div className="min-h-screen bg-[#f2f5ef] text-[#17231f]">
                <header className="border-b border-white/10 bg-[#18372f] text-white">
                    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
                        <Link to="/" className="flex w-fit items-center gap-3 font-semibold">
                            <span className="grid size-10 place-items-center rounded-xl bg-[#d7ee8b] text-lg text-[#18372f]">S</span>
                            <span className="font-serif text-xl">Study Buddy</span>
                        </Link>
                        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-1 text-sm">
                            <NavLink to="/" end className={({ isActive }) => `rounded-lg px-3 py-2 transition ${isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>Home</NavLink>
                            <NavLink to="/notes" className={({ isActive }) => `rounded-lg px-3 py-2 transition ${isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>My notes</NavLink>
                            <NavLink to="/ai-chat" className={({ isActive }) => `rounded-lg px-3 py-2 transition ${isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>AI tutor</NavLink>
                            <NavLink to="/login" className={({ isActive }) => `rounded-lg px-3 py-2 transition ${isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>Log in</NavLink>
                            <NavLink to="/register" className={({ isActive }) => `ml-1 rounded-lg bg-[#d7ee8b] px-4 py-2 font-semibold text-[#18372f] transition hover:bg-white ${isActive ? "ring-2 ring-white/60" : ""}`}>Join free</NavLink>
                            <Link to="/create-note" aria-label="Create a new note" title="Create a new note" className="ml-1 grid size-10 place-items-center rounded-lg border border-white/20 text-xl text-white transition hover:bg-white/10">+</Link>
                        </nav>
                    </div>
                </header>
                <main className="mx-auto max-w-6xl animate-[page-enter_350ms_ease-out_both] px-5 py-8 sm:px-8 sm:py-12">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/notes" element={<Note />} />
                        <Route path="/create-note" element={<CreateNote />} />
                        <Route path="/edit-note/:id" element={<EditNote />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/ai-chat" element={<AiChat />} />
                        <Route path="*" element={<div className="py-16 text-center"><h1 className="font-serif text-3xl font-semibold">Page not found</h1><Link className="mt-4 inline-block text-[#28634d] underline underline-offset-4" to="/">Return to dashboard</Link></div>} />

                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );

}

export default App;