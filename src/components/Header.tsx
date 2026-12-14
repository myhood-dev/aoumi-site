import Image from "next/image";
import Link from "next/link";
type Page = "top" | "critical-sprint" | "business" | "strength" | "about" | "news" | "contact" | "privacy";
const links = [{ label: "Business", href: "/business", page: "business" }, { label: "Critical Sprint", href: "/critical-sprint", page: "critical-sprint" }, { label: "Strength", href: "/strength", page: "strength" }, { label: "About", href: "/about", page: "about" }, { label: "News", href: "/news", page: "news" }, { label: "Contact", href: "/contact", page: "contact" }] as const;
export default function Header({activePage = "top"}: {activePage?: Page}) {
 return <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-10">
 <Link href="/" className="flex items-center gap-3" aria-label="青海株式会社 トップ"><Image src="/aoumi-logo-top.svg" alt="" width={36} height={28} className="h-8 w-auto"/><span className="text-xs font-semibold uppercase tracking-[.22em] text-[#071d30]">Aoumi Inc.</span></Link>
 <nav aria-label="メインナビゲーション" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium sm:gap-6 sm:text-sm">{links.map(link=><Link key={link.page} href={link.href} aria-current={activePage===link.page?"page":undefined} className={link.page==="contact"?"ocean-button rounded-full px-4 py-2 text-white":activePage===link.page?"font-bold text-[#176b8a] underline underline-offset-4":"text-slate-600 hover:text-[#176b8a]"}>{link.label}</Link>)}</nav></div></header>;
}