import { Link, useParams } from 'react-router-dom'
import {
    ArrowLeft,
    MapPin,
   
} from 'lucide-react'
import {
    UserRound,
    CalendarDays,
    Users,
    Hash,
    ShieldCheck
} from 'lucide-react'
import woman from "../assets/woman.png"
import { records } from '../data'
export default function Details() {
    const { code } = useParams(); const item = records[code]
    if (!item) return <main className="min-h-[70vh] md:ml-[100px]"><div className="container-main py-24"><p className="font-bold uppercase tracking-widest text-blue-800">Search result</p><h1 className="mt-4 text-4xl font-light text-ink">No information found</h1><p className="mt-4 text-slate-600">Try a valid zip code.</p><Link to="/#search" className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-800"><ArrowLeft size={17} /> Return to search</Link></div></main>
    return <main className="md:ml-[100px]">
        <section className="bg-[#30364a] py-16 text-white md:py-20"><div className="container-main"><Link to="/#search" className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white"><ArrowLeft size={16} /> Back to search</Link><p className="mt-12 text-sm font-bold uppercase tracking-[.2em] text-cyan-200">Search results · Live</p><h1 className="mt-4 max-w-3xl text-4xl font-light md:text-5xl">{item.title}</h1><p className="mt-5 max-w-2xl leading-8 text-white/75">{item.intro}</p><div className="mt-7 inline-flex items-center gap-2 border border-white/25 px-4 py-3 text-sm"><MapPin size={17} />{item.location} · Code {item.code}</div></div></section>


        <section className="container-main py-12 md:py-16">

            {/* Section heading */}
            <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-[.18em] text-[#17566b]">
                    Member identification
                </p>
                <h2 className="mt-2 text-3xl font-light text-[#263247] md:text-4xl">
                    Member Details
                </h2>
            </div>

            {/* MEMBER CARD */}
            <div className="member-card relative mx-auto max-w-[1100px] overflow-hidden rounded-2xl border border-[#c5d9e8] bg-[#eaf2fa] shadow-[0_15px_45px_rgba(25,54,85,.15)]">

                {/* Decorative background */}
                <div className="pointer-events-none absolute inset-0 opacity-40">
                    <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[35px] border-[#c6dce9]" />
                    <div className="absolute -bottom-36 -left-20 h-96 w-96 rounded-full border-[30px] border-[#d0e2ee]" />
                </div>

                {/* Manulife WATERMARK */}
                <div className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rotate-[-25deg] text-5xl font-black tracking-widest text-blue-900/[0.07] md:text-7xl">
                    Manulife
                </div>

                {/* CARD HEADER */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#17566b] px-5 py-5 md:px-8">

                    <div className="flex items-center gap-3">
                        <div className="flex gap-[3px]">
                            <span className="h-9 w-2 -skew-y-[25deg] bg-[#00a66a]" />
                            <span className="h-9 w-2 -skew-y-[25deg] bg-[#00a66a]" />
                            <span className="h-9 w-2 -skew-y-[25deg] bg-[#00a66a]" />
                        </div>

                        <div className="border-l border-slate-400 pl-3">
                            <h3 className="text-xl font-bold tracking-tight text-[#172b46] md:text-2xl">
                                Manulife
                            </h3>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-600">
                                Member Services
                            </p>
                        </div>
                    </div>

                    <div className="text-right">
                         <span className="hidden whitespace-nowrap font-serif text-[22px] italic text-blue-800 lg:block">
                        JohnHancock
                    </span>
                        <p className="text-xs text-slate-600">
                            Manulife IDENTIFICATION CARD
                        </p>
                    </div>

                </div>

                {/* CARD BODY */}
                <div className="relative z-10 grid gap-6 px-5 py-7 md:grid-cols-[.9fr_1.5fr] md:gap-8 md:px-8 md:py-9">

                    {/* MAIN PORTRAIT */}
                    <div className="flex flex-col items-center">
                        <div className="w-full max-w-[280px] overflow-hidden rounded-xl border-[5px] border-white bg-slate-200 shadow-md">
                            <img
                                src={woman}
                                alt="Manulife member portrait"
                                className="h-[260px] w-full object-cover"
                            />
                        </div>

                        <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                            Member photograph
                        </p>
                    </div>

                    {/* MEMBER INFORMATION */}
                    <div className="min-w-0">

                        <div className="mb-6">
                            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#17566b]">
                                Identification details
                            </p>

                            <h2 className="mt-2 text-2xl font-extrabold uppercase leading-tight text-[#174b79] md:text-3xl">
                                Manulife MEMBER CARD
                            </h2>

                            <p className="mt-1 text-sm font-semibold tracking-[.3em] text-[#174b79]">
                                MEMBER PROFILE
                            </p>
                        </div>

                        <div className="grid gap-x-7 gap-y-5 sm:grid-cols-2">

                            <div className="border-b border-[#9eb9cf] pb-2 sm:col-span-2">
                                <div className="mb-1 flex items-center gap-2 text-[#17566b]">
                                    <UserRound size={16} />
                                    <span className="text-xs font-bold uppercase">
                                        Full name
                                    </span>
                                </div>
                                <p className="text-lg font-semibold text-[#263247]">
                                    Abigail Benham
                                </p>
                            </div>

                            <div className="border-b border-[#9eb9cf] pb-2">
                                <div className="mb-1 flex items-center gap-2 text-[#17566b]">
                                    <CalendarDays size={16} />
                                    <span className="text-xs font-bold uppercase">
                                        Date of birth
                                    </span>
                                </div>
                                <p className="font-semibold text-[#263247]">
                                     08 / 1974
                                </p>
                            </div>

                            <div className="border-b border-[#9eb9cf] pb-2">
                                <div className="mb-1 flex items-center gap-2 text-[#17566b]">
                                    <Users size={16} />
                                    <span className="text-xs font-bold uppercase">
                                        Parent / PolicyHolder
                                    </span>
                                </div>
                                <p className="font-semibold text-[#263247]">
                                    Mr and Mrs Benham
                                </p>
                            </div>

                            <div className="border-b border-[#9eb9cf] pb-2 sm:col-span-2">
                                <div className="mb-1 flex items-center gap-2 text-[#17566b]">
                                    <Hash size={16} />
                                    <span className="text-xs font-bold uppercase">
                                        Identification code
                                    </span>
                                </div>
                                <p className="break-all text-lg font-bold tracking-wider text-[#263247]">
                                    {code || 'MBP-7843921-7'}
                                </p>
                            </div>
                            <div className="border-b border-[#9eb9cf] pb-2 sm:col-span-2">
                                <div className="mb-1 flex items-center gap-2 text-[#17566b]">
                                    {/* <Hash size={16} /> */}
                                    <span className="text-xs font-bold uppercase">
                                        Policy Number
                                    </span>
                                </div>
                                <p className="break-all text-sm font-bold tracking-normal text-[#32425f]">
                                    Head of Participant, Outcomes at Manulife John Hancock Investments and retirement.
                                </p>
                            </div>

                        </div>

                        {/* SECONDARY PORTRAIT */}
                        <div className="mt-7 flex items-center justify-end gap-4">
                            <div className="text-right">
                                <p className="text-xs font-bold uppercase text-[#17566b]">
                                    Member verification
                                </p>
                                <p className="mt-1 text-xs text-green-500">
                                    Verified
                                </p>
                            </div>

                            <div className="h-20 w-20 overflow-hidden rounded-full border-4 border-white bg-slate-200 shadow">
                                <img
                                    src={woman}
                                    alt=" member thumbnail"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                {/* CARD FOOTER */}
                <div className="relative z-10 flex flex-col justify-between gap-5 border-t-2 border-[#17566b] bg-white/50 px-5 py-5 sm:flex-row sm:items-center md:px-8">

                    <div>
                        <div className="flex items-center gap-2 text-[#17566b]">
                            <ShieldCheck size={19} />
                            <span className="text-xs font-bold uppercase tracking-wider">
                                 Record
                            </span>
                        </div>

                        <p className="mt-2 text-xs font-bold uppercase text-slate-600">
                            Handles external relationships with agencies over recovery.
                        </p>
                    </div>

                    {/* Decorative barcode */}
                    <div className="flex items-center gap-[3px] self-start bg-white p-2 sm:self-auto" aria-hidden="true">
                        {[3, 1, 4, 2, 5, 2, 3, 1, 5, 2, 4, 1, 3, 5, 2, 1, 4, 3, 2, 5, 1, 3, 4, 2].map((width, index) => (
                            <span
                                key={index}
                                className="h-10 bg-[#172b46]"
                                style={{ width: `${width}px` }}
                            />
                        ))}
                    </div>

                </div>

                {/* Manulife LABEL */}
                <div className="absolute bottom-2 right-3 rounded bg-[#17566b] px-3 py-1 text-[9px] font-bold tracking-[.2em] text-white">
                    OFFICIAL ID
                </div>

            </div>

        </section>

    </main>
}
