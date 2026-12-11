import { ArrowRight, Handshake, Settings, Award, TrendingUp } from 'lucide-react'
import SearchPanel from '../components/SearchPanel'

const cards=[
 {title:<>A <em className="font-serif">great partner</em><br/> makes you better</>,text:'Discover a partner focused on helping you reach your goals.'},
 {title:<>Making it easy to do<br/> business together</>,text:'Discover how we collaborate to help you meet your goals.'},
 {title:<>Providing service<br/> excellence</>,text:'Experience how our industry expertise enables us to provide service tailored to each customer.'},
 {title:<>Delivering better<br/> outcomes</>,text:'Partner with us to help you, your sponsors, and your participants seek impactful results.'}
]
const features=[
 {icon:Handshake,title:'A partnership built around you',text:'Work with a team focused on helping retirement plan professionals serve their clients.'},
 {icon:Settings,title:'A simpler experience',text:'Explore practical tools and resources designed to make everyday plan tasks easier.'},
 {icon:Award,title:'Experience that matters',text:'Find educational material and service information for each stage of the retirement journey.'},
 {icon:TrendingUp,title:'Better-informed outcomes',text:'Help participants understand the value of saving and planning for the future.'}
]
export default function Home(){return <>
  <main className="md:ml-[100px]">
    <section className="hero-photo relative min-h-[690px] overflow-visible text-white md:min-h-[700px]">
      <div className="container-main relative z-10 pt-20 md:pt-[82px]">
        <div className="max-w-[660px]">
          <h1 className="text-[42px] font-light leading-[1.17] tracking-[-1.3px] sm:text-[52px] md:text-[58px]">Helping people{" "} <br className="hero-break"/>confidently save and<br className="hero-break"/>invest for their retirement<br className="hero-break"/>goals</h1>
          <p className="mt-8 max-w-[680px] text-[17px] leading-[2] text-white">We partner with retirement plan professionals to make it easier for sponsors to offer a retirement plan that can help provide better participant outcomes.</p>
        </div>
      </div>
      <div className="hero-cards container-main absolute -bottom-[125px] left-1/2 z-20 grid w-[calc(100%-36px)] -translate-x-1/2 grid-cols-1 bg-white text-ink shadow-[0_8px_30px_rgba(0,0,0,.13)] sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card,i)=><article key={i} className="info-card min-h-[230px] px-7 py-9 md:px-9 md:py-12"><h2 className={`text-[25px] leading-[1.3] ${i===0?'font-bold':'font-normal'}`}>{card.title}</h2><p className="mt-5 text-[17px] leading-[1.9] text-[#173354]">{card.text}</p></article>)}
      </div>
    </section>
    <div className="hero-spacer h-[180px] bg-white"/>
    <section className="container-main py-16">
      <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[.18em] text-blue-800">How we work with you</p><h2 className="mt-4 text-4xl font-light leading-tight text-ink md:text-5xl">Helping you make a difference for participants</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Explore the support, service and insights that can help make workplace retirement plans work better for the people who depend on them.</p></div>
      <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">{features.map(({icon:Icon,title,text})=><article key={title} className="border-t-2 border-blue-800 pt-6"><Icon size={30} className="text-blue-800"/><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-3 text-[15px] leading-7 text-slate-600">{text}</p></article>)}</div>
    </section>
    <SearchPanel/>

    <section className="container-main pt-16 md:pt-20">
      <div className="grid overflow-hidden shadow-sm md:grid-cols-[2fr_1fr]">
        <div className="flex min-h-[300px] flex-col justify-center bg-[#272c40] px-8 py-10 text-white md:px-10 lg:px-12">
          <h2 className="max-w-[760px] text-[30px] font-light leading-[1.25] tracking-tight md:text-[38px]">A longer life deserves a better plan</h2>
          <p className="mt-7 max-w-[760px] text-[16px] leading-[1.9] text-white/90 md:text-[18px]">
            Our latest research explores how people are preparing for longer lives. The findings point to an important opportunity: awareness is a start, but taking action can help people feel more prepared for the future.
          </p>
          <a href="#outcomes" className="mt-8 inline-flex w-fit items-center gap-2 text-[15px] font-bold text-white hover:underline">
            <span className="grid h-[19px] w-[19px] place-items-center rounded-full border border-white"><ArrowRight size={12}/></span>
            See what we learned
          </a>
        </div>
        <div className="min-h-[260px] bg-slate-200">
          <img
            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1100&q=85"
            alt="Three generations spending time together outdoors"
            className="h-full min-h-[260px] w-full object-cover"
          />
        </div>
      </div>
    </section>

    <section id="outcomes" className="container-main scroll-mt-24 pb-20 pt-16 md:pt-20">
      <h2 className="text-[30px] font-light leading-tight tracking-tight text-[#263247] md:text-[40px]">Better outcomes start with new ideas</h2>
      <p className="mt-5 text-[17px] leading-7 text-[#344256] md:text-[18px]">
        Explore our research, insights, and solutions shaping the future of retirement plans.
      </p>
      <div className="mt-16 grid border border-slate-100 bg-white shadow-[0_8px_30px_rgba(0,0,0,.06)] md:grid-cols-3">
        <article className="min-h-[260px] border-b border-slate-100 px-10 py-10 md:border-b-0 md:border-r md:px-12">
          <div className="mb-8 text-black"><svg viewBox="0 0 112 112" className="h-[92px] w-[92px]" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="square" strokeLinejoin="miter"><path d="M24 83h65M31 83V52h51v31M43 52V25h27v16H43M42 66h7m9 0h7m9 0h2"/></svg></div>
          <h3 className="text-xl font-semibold text-[#263247]">Practical plan support</h3>
          <p className="mt-3 text-[15px] leading-7 text-slate-600">Explore tools and ideas that can help make retirement plan administration easier.</p>
        </article>
        <article className="min-h-[260px] border-b border-slate-100 px-10 py-10 md:border-b-0 md:border-r md:px-12">
          <div className="mb-8 text-black"><svg viewBox="0 0 112 112" className="h-[92px] w-[92px]" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="square" strokeLinejoin="round"><circle cx="56" cy="55" r="12"/><path d="M56 40V12m0 0L39 29m17-17 17 17M44 64 21 87m0 0h22m-22 0V65M68 64l23 23m0 0H69m22 0V65"/></svg></div>
          <h3 className="text-xl font-semibold text-[#263247]">Flexible solutions</h3>
          <p className="mt-3 text-[15px] leading-7 text-slate-600">Learn about approaches that can respond to different plan and participant needs.</p>
        </article>
        <article className="min-h-[260px] px-10 py-10 md:px-12">
          <div className="mb-8 text-black"><svg viewBox="0 0 112 112" className="h-[92px] w-[92px]" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="square" strokeLinejoin="round"><path d="M31 92V79a34 34 0 1 1 48-7h-7v20H58"/><path d="M54 32v37m-10-26c0-7 20-8 20 0 0 5-4 7-10 8s-10 3-10 8c0 8 20 8 20 0"/></svg></div>
          <h3 className="text-xl font-semibold text-[#263247]">Research and insights</h3>
          <p className="mt-3 text-[15px] leading-7 text-slate-600">Discover perspectives that can help inform conversations about retirement readiness.</p>
        </article>
      </div>
    </section>

    <section id="resources" className="container-main py-20"><div className="grid gap-8 bg-[#f2f4f7] p-8 md:grid-cols-2 md:p-14"><div><p className="text-sm font-bold uppercase tracking-[.18em] text-blue-800">Financial professional resources</p><h2 className="mt-4 text-3xl font-light leading-tight md:text-4xl">Information to support your next conversation.</h2></div><div><p className="leading-8 text-slate-600">Browse sample educational topics and learn more about retirement planning concepts. Use the ZIP search above to open a sample details page.</p><a href="#search" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-800">Search resources <ArrowRight size={18}/></a></div></div></section>
  </main>
</>}
