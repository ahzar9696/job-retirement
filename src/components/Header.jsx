
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Search, UserCircle, Headset, Menu, X } from 'lucide-react'

export default function Header() {
    const [value, setValue] = useState('')
    const [error, setError] = useState('')
    const [mobileOpen, setMobileOpen] = useState(false)
    const [mobileSearch, setMobileSearch] = useState(false)

    const navigate = useNavigate()

    function search(e) {
        e.preventDefault()

        const code = value.trim().toUpperCase()

        if (!/^MBP-\d{7}-\d$/.test(code)) {
            setError('Enter a valid code.')
            return
        }

        setError('')
        setMobileSearch(false)
        setMobileOpen(false)

        navigate(`/details/${code}`)
    }

    function updateValue(e) {
        setValue(e.target.value.toUpperCase())
        setError('')
    }

    return (
        <header className="site-header relative z-50 ml-0 flex min-h-[88px] w-full items-center border-b border-slate-200 bg-white px-3 sm:px-5 md:ml-[100px] md:w-[calc(100%-100px)] md:px-5 lg:px-8">

            <div className="header-inner flex min-w-0 w-full items-center gap-2 md:gap-3 xl:gap-5">

                {/* BRAND LOGO */}
                <Link
                    to="/"
                    className="brand-lockup flex min-w-0 shrink-0 items-center gap-2 md:gap-3"
                    aria-label="Manulife Retirement home"
                >
                    <span className="brand-mark flex shrink-0 items-center gap-[3px]">
                        <i className="block h-[30px] w-[6px] -skew-y-[28deg] bg-[#00a66a] md:h-[34px] md:w-[8px]" />
                        <i className="block h-[30px] w-[6px] -skew-y-[28deg] bg-[#00a66a] md:h-[34px] md:w-[8px]" />
                        <i className="block h-[30px] w-[6px] -skew-y-[28deg] bg-[#00a66a] md:h-[34px] md:w-[8px]" />
                    </span>

                    <span className="brand-name shrink-0 border-r border-slate-400 pr-2 leading-none md:pr-3">
                        <b className="block text-[16px] tracking-tight text-black md:text-[24px]">
                            Manulife
                        </b>
                        <small className="mt-1 block text-[10px] text-slate-700 md:text-[15px]">
                            Retirement
                        </small>
                    </span>

                    <span className=" whitespace-nowrap font-serif text-[16px] md:text-[24px]  italic text-white lg:text-blue-800">
                        JohnHancock
                    </span>
                </Link>

                {/* DESKTOP SEARCH */}
                <form
                    onSubmit={search}
                    className="desktop-search relative ml-1 hidden h-[56px] min-w-0 flex-1 md:flex"
                >
                    <input
                        type="text"
                        value={value}
                        onChange={updateValue}
                        maxLength={13}
                        placeholder="Search by identification code"
                        aria-label="Search by identification code"
                        className="h-full w-full min-w-0 border border-slate-300 bg-white px-4 pr-16 text-[15px] outline-none focus:border-blue-700"
                    />

                    <button
                        type="submit"
                        aria-label="Search"
                        className="absolute right-0 top-0 grid h-[56px] w-[58px] shrink-0 place-items-center bg-[#0800c9] text-white hover:bg-blue-800"
                    >
                        <Search size={22} strokeWidth={3} />
                    </button>

                    {error && (
                        <span className="absolute left-0 top-[60px] z-50 bg-white px-3 py-2 text-xs text-red-600 shadow">
                            {error}
                        </span>
                    )}
                </form>

                {/* CONTACT - DESKTOP */}
                <a
                    href="mailto:hello@example.com"
                    className="contact-link hidden shrink-0 items-center gap-2 whitespace-nowrap text-[16px] font-semibold text-black lg:flex"
                >
                    <Headset size={25} />
                    Contact us
                </a>

                {/* ABOUT - DESKTOP ONLY */}
                <Link
                    to="/about"
                    className="about-link hidden shrink-0 items-center gap-2 whitespace-nowrap text-[16px] font-semibold text-black md:flex"
                >
                    <UserCircle size={23} />
                    <span className="hidden lg:inline">About</span>
                </Link>

                {/* LEARN MORE - DESKTOP */}
                <Link
                    to="/about"
                    className="register-link hidden shrink-0 whitespace-nowrap border-2 border-[#ff4438] px-5 py-[13px] text-[16px] font-semibold text-black transition hover:bg-red-50 xl:block"
                >
                    Learn more
                </Link>

                {/* MOBILE SEARCH BUTTON */}
                <button
                    type="button"
                    onClick={() => {
                        setMobileSearch(!mobileSearch)
                        setMobileOpen(false)
                        setError('')
                    }}
                    className="mobile-header-action ml-auto shrink-0 text-white"
                    aria-label="Toggle identification code search"
                    aria-expanded={mobileSearch}
                >
                    {mobileSearch ? <X size={24} /> : <Search size={24} />}
                </button>

                {/* MOBILE MENU BUTTON */}
                <button
                    type="button"
                    onClick={() => {
                        setMobileOpen(!mobileOpen)
                        setMobileSearch(false)
                        setError('')
                    }}
                    className="mobile-menu-button shrink-0 text-white"
                    aria-label="Toggle navigation"
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>

            {/* MOBILE SEARCH PANEL */}
            {mobileSearch && (
                <form
                    onSubmit={search}
                    className="mobile-search-panel absolute left-0 right-0 top-full z-50 flex w-full min-w-0 gap-2 bg-[#30364a] p-3 shadow-lg md:hidden"
                >
                    <input
                        autoFocus
                        type="text"
                        value={value}
                        onChange={updateValue}
                        maxLength={13}
                        placeholder="Zip code"
                        aria-label="Identification code"
                        className="h-11 min-w-0 flex-1 border-0 px-3 text-sm text-slate-900 outline-none"
                    />

                    <button
                        type="submit"
                        className="grid h-11 w-12 shrink-0 place-items-center bg-[#0800c9] text-white"
                        aria-label="Search identification code"
                    >
                        <Search size={20} />
                    </button>

                    {error && (
                        <span className="absolute left-3 top-full z-50 max-w-[calc(100%-24px)] bg-white p-2 text-xs text-red-600 shadow">
                            {error}
                        </span>
                    )}
                </form>
            )}

            {/* MOBILE NAVIGATION */}
            {mobileOpen && (
                <nav className="mobile-nav absolute left-0 right-0 top-full z-50 flex w-full flex-col gap-4 border-t border-white/10 bg-[#30364a] p-5 text-white shadow-lg md:hidden">

                    <Link
                        to="/"
                        onClick={() => setMobileOpen(false)}
                    >
                        Home
                    </Link>

                    <Link
                        to="/about"
                        onClick={() => setMobileOpen(false)}
                    >
                        About us
                    </Link>

                    <a
                        href="/#resources"
                        onClick={() => setMobileOpen(false)}
                    >
                        Financial professional resources
                    </a>

                    <a href="mailto:hello@example.com">
                        Contact us
                    </a>

                </nav>
            )}

        </header>
    )
}
