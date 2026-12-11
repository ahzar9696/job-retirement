import { NavLink } from 'react-router-dom'
import { Home, Gauge, BriefcaseBusiness, UsersRound, Eye, PanelsTopLeft, BookOpen } from 'lucide-react'

const items = [
  { label: 'Dashboard', icon: Gauge, to: '/#dashboard' },
  { label: <>Retirement<br/>products</>, icon: BriefcaseBusiness, to: '/#products', arrow: true },
  { label: <>Participant<br/>experience</>, icon: UsersRound, to: '/#participant' },
  { label: 'Viewpoints', icon: Eye, to: '/#viewpoints' },
  { label: 'About us', icon: PanelsTopLeft, to: '/about' },
  { label: <>Financial<br/>professional<br/>resources</>, icon: BookOpen, to: '/#resources' },
]
export default function Sidebar() {
  return <aside className="fixed bottom-0 left-0 top-0 z-[60] hidden w-[100px] bg-[#30364a] text-white md:flex md:flex-col">
    <NavLink to="/" aria-label="Home" className="grid h-[96px] shrink-0 place-items-center border-b border-white/10 hover:bg-white/10"><Home size={29} strokeWidth={2}/></NavLink>
    <nav className="flex-1 overflow-y-auto">
      {items.map(({label,icon:Icon,to,arrow},i)=><NavLink key={i} to={to} className={({isActive})=>`side-link relative flex flex-col items-center justify-center gap-2 px-2 text-center text-[14px] leading-[17px] ${isActive?'active':''}`}>
        <Icon size={27} strokeWidth={2}/><span>{label}</span>{arrow && <span className="absolute right-2 top-1/2 -translate-y-1/2 text-2xl">›</span>}
      </NavLink>)}
    </nav>
  </aside>
}
