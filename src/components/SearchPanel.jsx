
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

export default function SearchPanel() {
    const [code, setCode] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    function submit(e) {
        e.preventDefault()

        const searchCode = code.trim().toUpperCase()

        if (!/^MBP-\d{7}-\d$/.test(searchCode)) {
            setError('Enter a valid code.')
            return
        }

        setError('')
        navigate(`/details/${searchCode}`)
    }

    return (
        <section id="search" className="scroll-mt-20 bg-[#f0f2f5] py-16">
            <div className="container-main grid items-center gap-8 md:grid-cols-[.8fr_1.2fr]">

                <div>
                    <p className="text-sm font-bold uppercase tracking-[.18em] text-blue-800">
                        Search resources
                    </p>

                    <h2 className="mt-3 text-3xl font-light text-ink md:text-4xl">
                        Find information by identification code
                    </h2>

                    <p className="mt-3 leading-7 text-slate-600">
                        Enter your identification code to view the related details.
                    </p>
                </div>

                <form onSubmit={submit} className="bg-white p-5 shadow-sm md:p-7">

                    <label htmlFor="zip" className="mb-3 block text-sm font-semibold">
                        Enter identification code
                    </label>

                    <div className="flex">
                        <input
                            id="zip"
                            type="text"
                            value={code}
                            onChange={(e) => {
                                setCode(e.target.value.toUpperCase())
                                setError('')
                            }}
                            maxLength={13}
                            placeholder="Zip code"
                            className="h-[56px] min-w-0 flex-1 border border-slate-300 px-4 text-lg outline-none focus:border-blue-800"
                        />

                        <button
                            type="submit"
                            aria-label="Search"
                            className="grid h-[56px] w-[60px] shrink-0 place-items-center bg-[#0800c9] text-white hover:bg-blue-800"
                        >
                            <Search size={23} />
                        </button>
                    </div>

                    {error && (
                        <p className="mt-2 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <p className="mt-3 text-xs text-slate-500">
                        Enter a valid zip code.
                    </p>

                </form>
            </div>
        </section>
    )
}
