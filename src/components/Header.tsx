"use client";
import {useState,useEffect} from "react";
import Image from "next/image";
import Link from "next/link";
type Page = "top" | "critical-sprint" | "business" | "strength" | "about" | "news" | "contact" | "privacy";
const links = [{ label: "事業紹介", href: "/business", page: "business" }, { label: "事業開発・実行支援", href: "/critical-sprint", page: "critical-sprint" }, { label: "青海の強み", href: "/strength", page: "strength" }, { label: "会社概要", href: "/about", page: "about" }, { label: "お知らせ", href: "/news", page: "news" }, { label: "お問い合わせ", href: "/contact", page: "contact" }] as const;
export default function Header({activePage = "top"}: {activePage?: Page}) {
 const [open,setOpen]=useState(false);
 useEffect(()=>{if(!open)return;const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey)},[open]);
 return <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
 <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 lg:px-8">
 <Link href="/" onClick={()=>setOpen(false)} className="flex min-h-12 shrink-0 items-center gap-3" aria-label="青海株式会社 トップ"><Image src="/aoumi-logo-top.svg" alt="" width={36} height={28} className="h-8 w-auto"/><span className="text-sm font-semibold uppercase tracking-[.14em] text-[#071d30]">Aoumi Inc.</span></Link>
 <nav aria-label="メインナビゲーション" className="hidden items-center gap-4 text-base font-medium xl:flex">{links.map(link=><Link key={link.page} href={link.href} aria-current={activePage===link.page?"page":undefined} className={"flex min-h-12 items-center whitespace-nowrap "+(link.page==="contact"?"ocean-button rounded-full px-5 text-white":activePage===link.page?"font-bold text-[#176b8a] underline underline-offset-4":"text-slate-700 hover:text-[#176b8a]")}>{link.label}</Link>)}</nav>
 <div className="flex items-center gap-2 xl:hidden"><Link href="/contact" onClick={()=>setOpen(false)} className="ocean-button hidden min-h-12 items-center rounded-full px-4 text-base font-semibold text-white sm:flex">お問い合わせ</Link><button type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="mobile-navigation" className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold text-slate-900"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open?<path d="m6 6 12 12M18 6 6 18"/>:<path d="M3 6h18M3 12h18M3 18h18"/>}</svg>{open?"閉じる":"メニュー"}</button></div>
 </div>
 {open&&<nav id="mobile-navigation" aria-label="スマートフォン用ナビゲーション" className="max-h-[75dvh] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-4 xl:hidden">{links.map(link=><Link key={link.page} href={link.href} onClick={()=>setOpen(false)} aria-current={activePage===link.page?"page":undefined} className={"flex min-h-14 items-center justify-between border-b border-slate-100 px-3 py-4 text-lg font-medium "+(activePage===link.page?"bg-teal-50 text-teal-900":"text-slate-800")}>{link.label}<span aria-hidden="true">→</span></Link>)}</nav>}
 </header>;
}