import Link from "next/link";
export const strengths = [
 {number:"01",en:"AI Native",title:"商業活動の知能化",description:"市場分析、商品発掘、クリエイティブ制作、販売管理にAIを組み込み、商業活動の生産性と意思決定の精度を高めます。"},
 {number:"02",en:"Demand Creation",title:"需要を生み出す力",description:"商品の価値を見つけ、動画・SNS・ブランド設計を通じて伝え、購買機会を生み出すことを目指します。"},
 {number:"03",en:"Global Commerce",title:"市場を越える販売力",description:"国内外のECやソーシャルコマースを活用し、商品と市場をつなぐ新たな販路を開拓します。"}
];
export function SectionLabel({children}:{children:React.ReactNode}) {return <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#176b8a]">{children}</p>}
export function StrengthCards(){return <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">{strengths.map(s=><article key={s.number} className="bg-white p-7 md:p-9"><span className="text-4xl font-light text-[#176b8a]">{s.number}</span><p className="mt-8 text-xs uppercase tracking-widest text-slate-500">{s.en}</p><h3 className="mt-3 text-xl font-semibold text-[#071d30]">{s.title}</h3><p className="mt-4 text-sm leading-8 text-slate-600">{s.description}</p></article>)}</div>}
export function Partnership(){return <section className="bg-[#10344c] text-white"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28"><p className="text-xs tracking-[.25em] text-slate-300">PARTNERSHIP</p><h2 className="mt-5 text-3xl font-semibold md:text-5xl">ともに、新しい市場を。</h2><p className="mt-5 leading-relaxed text-slate-200">メーカー・問屋・事業パートナーの皆様へ。</p><Link href="/contact" className="mt-8 inline-block bg-white px-7 py-4 text-sm font-semibold text-[#071d30] hover:bg-slate-100">お問い合わせ →</Link></div></section>}
