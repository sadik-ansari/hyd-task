import { useEffect, useRef, useState } from "react";
import myImage from "../assets/avatar.png";
import { HiOutlineDotsCircleHorizontal } from "react-icons/hi";
import { IoSend } from "react-icons/io5";

function UserData() {
    const [message, setMessage] = useState("");
    const [suggestion, setSuggestion] = useState("");
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi how can i help you 👋", sender: "other" },
        { id: 2, text: "Hi! ", sender: "me" },
        { id: 3, text: "Hi! How are you today ", sender: "other" },
        { id: 4, text: "May i know your name today ", sender: "other" },
        { id: 5, text: "Aakash dave ", sender: "me" },
        { id: 6, text: "May please tell me someting about you today ", sender: "other" },
    ]);

    const suggestions = [
        {
            text: "suggested events for me",
            theme: "orange"
        },
        {
            text: "suggest few new career-oriented events",
            theme: "green"
        },
        {
            text: "Modern UI design tips",
            theme: "orange"
        },
        {
            text: "How to stay productive while working from home?",
            theme: "green"
        },
        {
            text: "carreer guidance for me",
            theme: "orange"
        }
    ];


    const visibleSuggestions = suggestions
        .filter(s =>
            message.length === 0
                ? true
                : s.text.toLowerCase().includes(message.toLowerCase())).slice(0, 2);

    const themeStyles = {
        orange:
            "border-orange-400/40 bg-orange-400/10 text-white hover:bg-orange-400/20",

        green:
            "border-emerald-400/40 bg-emerald-400/10 text-white hover:bg-emerald-400/20"
    };


    const handleChange = (value) => {
        setMessage(value);

        if (!value) {
            setSuggestion("");
            return;
        }

        const match = suggestions.find(s =>
            s.toLowerCase().startsWith(value.toLowerCase())
        );

        setSuggestion(match || "");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Tab" && suggestion) {
            e.preventDefault();
            setMessage(suggestion);
            setSuggestion("");
        }
    };

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (message.trim() === "") return;

        setMessages([
            ...messages,
            { id: Date.now(), text: message, sender: "me" },
        ]);
        setMessage("");
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 min-h-[70vh]">
            {/* LEFT CONTAINER */}
            <div className="flex-1 h-fit relative rounded-3xl p-[1px] bg-gradient-to-br from-white/10 via-white/5 to-transparent shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

                <div className="rounded-3xl overflow-hidden bg-white/[0.0] backdrop-blur-md border border-white/10">

                    <img
                        src={myImage}
                        alt="cover"
                        className="w-full max-h-[620px] xl:max-h-[760px] object-cover object-center"
                    />

                </div>
            </div>


            {/* RIGHT CONTAINER */}
            <div className="flex-1 relative rounded-3xl p-[1px] bg-gradient-to-br from-white/10 via-white/5 to-transparent">

                {/* Inner Glass Panel */}
                <div className="relative flex flex-col min-h-[420px] max-h-[700px] xl:max-h-[760px] h-full rounded-3xl overflow-hidden bg-white/[0.02] backdrop-blur-2xl border border-white/5">

                    {/* HEADER */}
                    <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/5">
                        <div className="flex items-center gap-3">
                            <img
                                src={myImage}
                                alt="avatar"
                                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
                            />
                            <h2 className="font-semibold text-white tracking-widest text-sm sm:text-base">
                                CareersAI
                            </h2>
                        </div>

                        <button className="text-white hover:text-gray-300">
                            <HiOutlineDotsCircleHorizontal className="text-3xl sm:text-4xl" />
                        </button>
                    </div>

                    {/* MESSAGE AREA */}
                    <div
                        className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5 pr-2"
                    >
                        {messages.map((msg) => (
                            <div key={msg.id} className="grid grid-cols-[1fr_auto_1fr]">

                                <div className={`${msg.sender === "me"
                                    ? "col-start-3 justify-self-end"
                                    : "col-start-1 justify-self-start"}`}>

                                    <div className={`min-w-[300px] max-w-[90%] sm:max-w-[75%] lg:max-w-[60%] tracking-widest font-light px-3 sm:px-4 py-2 rounded-2xl
                                                    text-[14px] sm:text-[16px] lg:text-[18px] leading-6 sm:leading-7 break-words
                                                    ${msg.sender === "me"
                                            ? "bg-white/[0.05] border border-white/10 backdrop-blur-sm text-right"
                                            : "bg-white/[0.03] border border-white/5 text-left"}`}>
                                        {msg.text}
                                    </div>

                                </div>
                            </div>
                        ))}
                    <div ref={bottomRef} />
                    </div>
                    {/* INPUT AREA */}
                    <div className="p-4 sm:p-5">

                        {/* Suggestions */}
                        {visibleSuggestions.length > 0 && (
                            <div className="mb-3 flex flex-wrap gap-2 sm:gap-3">
                                {visibleSuggestions.map((item, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setMessage(item.text)}
                                        className={`border backdrop-blur-md tracking-widest rounded-full px-4 py-2 text-[12px] sm:text-[14px] cursor-pointer transition whitespace-nowrap
                                ${index % 2 === 0 ? themeStyles.orange : themeStyles.green}`}
                                    >
                                        {item.text}
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Ask your query..."
                                value={message}
                                onChange={(e) => handleChange(e.target.value)}
                                className="w-full rounded-full bg-white/[0.05] border border-white/10 pl-5 pr-12 sm:pl-6 sm:pr-14 py-3 sm:py-4 text-[15px] sm:text-[17px] lg:text-[18px]text-white placeholder-white/40 outline-none focus:border-white/20 focus:bg-white/[0.07] transition"
                            />

                            <button
                                onClick={handleSend}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center">
                                <IoSend className="text-xl sm:text-2xl text-white/90" />
                            </button>
                        </div>

                    </div>

                </div>
            </div>


        </div>
    );
}

export default UserData;
