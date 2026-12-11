import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Footer from './components/Footer'
import Feedback from './components/Feedback'
import Home from './pages/Home'
import About from './pages/About'
import Details from './pages/Details'
function ScrollReset(){const {pathname,hash}=useLocation();useEffect(()=>{if(hash){setTimeout(()=>document.querySelector(hash)?.scrollIntoView({behavior:'smooth'}),80)}else window.scrollTo(0,0)},[pathname,hash]);return null}
export default function App(){return <><ScrollReset/><Sidebar/><Header/><Feedback/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/details/:code" element={<Details/>}/><Route path="*" element={<main className="md:ml-[100px] p-20"><h1 className="text-4xl">Page not found</h1><a href="/" className="mt-5 inline-block text-blue-800 underline">Go home</a></main>}/></Routes><div className="md:ml-[100px]"><Footer/></div></>}
