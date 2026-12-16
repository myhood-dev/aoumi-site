"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Link from "next/link";

const principles = [
  {
    num: "01",
    principle: "愛を持つ、愛を知る。プロダクトに、人に、社会に。",
    detail:
      "表面の便利さではなく、人の感情と社会への影響まで引き受けて設計する。",
  },
  {
    num: "02",
    principle:
      "社会にプロダクトを届けるのではなく、プロダクトが社会を規定することの責任を持つ。",
    detail:
      "プロダクトは道具ではなく、新しい行動や関係性の前提そのものをデザインする。",
  },
  {
    num: "03",
    principle:
      "シンプルな問題を複雑に解くのではなく、より多くの問題をシンプルに解く。シンプルに解けるまで向き合う。",
    detail:
      "機能を足して誤魔化すのではなく、課題を捉え直して、誰にでも使える形まで磨き切る。",
  },
  {
    num: "04",
    principle:
      "プロダクトで語る。プロダクトですべてが伝わる。プロダクトでしか伝わらない。",
    detail:
      "思想も美学も本気度も、最後は触れた体験の中にしか宿らない。",
  },
];

const companyInfo = [
  { label: "会社名", value: "青海株式会社（Aoumi Inc.）" },
  { label: "設立", value: "2023年4月12日" },
  {
    label: "事業内容",
    value:
      "コマース・ブランド事業\n国内外の商品販売・流通\nコンテンツの企画・制作\nITサービスの企画・開発・運用（MyHood）\nクリティカルスプリント（事業開発・実行支援）",
  },
  { label: "役員", value: "代表取締役 CEO  渡辺 啓太" },
  { label: "適格請求書発行事業者登録番号", value: "T5190001030337" },
  { label: "法人番号", value: "5190001030337" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header activePage="about" />

      <main className="mx-auto max-w-3xl px-5 pb-16 pt-14 md:px-8 md:pt-20">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-slate-400">
            About
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            会社概要
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-500 md:text-[15px]">
            青海株式会社（Aoumi Inc.）は、AIとプロモーションを活用し、商品の発掘から国内外の販売までを手掛けるAIネイティブ商社です。
          </p>
        </Reveal>

        <Reveal delay={150}>
          <dl className="mt-12 space-y-0 divide-y divide-slate-100">
            {companyInfo.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 py-5 sm:flex-row sm:gap-8"
              >
                <dt className="w-full shrink-0 text-xs font-semibold tracking-wide text-slate-400 sm:w-56 sm:text-[13px]">
                  {item.label}
                </dt>
                <dd className="whitespace-pre-line text-sm text-slate-700">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-20">
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cyan-700">Mission</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">商業を、再発明する。</h2>
            <p className="mt-2 text-lg text-slate-500">Reinventing Commerce.</p>
            <p className="mt-4 leading-relaxed text-slate-600">創造的な挑戦から生まれた価値を、必要とする人に届ける。AIとプロモーションを活用して商業の可能性を広げ、次の挑戦につながる経済循環をつくります。</p>
          </div>
        </Reveal>

        <Reveal delay={210}><div className="mt-16 border-t border-slate-200 pt-10"><p className="text-xs font-semibold tracking-widest text-cyan-700">VISION</p><h2 className="mt-4 text-3xl font-bold">価値あるものが、あるべき場所に届く世界。</h2><p className="mt-5 leading-8 text-slate-700">地域で生まれた商品やサービスが、地域の外でも必要とされる人へ届くように。青海は、需要を見つけ、価値を伝え、販売につなげる仕組みを育てていきます。</p></div></Reveal>
        <Reveal delay={215}><div className="mt-16 border-t border-slate-200 pt-10"><p className="text-xs font-semibold tracking-widest text-cyan-700">FOUNDER</p><h2 className="mt-4 text-2xl font-bold">代表者について</h2><p className="mt-4 font-semibold">代表取締役 CEO 渡辺 啓太</p><p className="mt-4 leading-8 text-slate-700">個人事業として地域の店舗・企業の営業やマーケティング、事業づくりを支援し、2023年に青海株式会社を設立。現在は自社サービスの開発、コマース事業、事業開発・実行支援に取り組んでいます。</p><Link href="/critical-sprint#cases" className="mt-5 inline-block font-semibold text-teal-800">過去の支援実績を見る →</Link></div></Reveal>
        {/* Product Design Principles */}
        <Reveal delay={220}>
          <div className="mt-14">
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cyan-600/80">
              Philosophy
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              プロダクトデザイン指針
            </h2>
            <p className="mt-4 text-sm leading-[1.9] text-slate-600 md:text-[15px]">
              青海がプロダクトをつくるときに、自分たちに課している4つの原則です。
            </p>

            <ol className="mt-8 space-y-5">
              {principles.map((item) => (
                <li
                  key={item.num}
                  className="rounded-2xl border border-cyan-100/70 bg-white/70 p-5 backdrop-blur-sm md:p-6"
                >
                  <span className="text-[11px] font-bold tracking-wider text-cyan-500">
                    {item.num}
                  </span>
                  <p className="mt-2 text-base font-bold leading-relaxed text-slate-900">
                    {item.principle}
                  </p>
                  <p className="mt-2 text-sm leading-[1.8] text-slate-500">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-14">
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 transition-colors hover:text-cyan-900"
            >
              <span
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden
              >
                &larr;
              </span>
              トップページに戻る
            </Link>
          </div>
        </Reveal>
      </main>

      <section className="ocean-hero text-slate-900">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <p className="text-xs font-semibold tracking-[.25em] text-cyan-800">OUR PHILOSOPHY</p>
          <h2 lang="en" className="mt-8 max-w-5xl text-3xl font-light leading-tight md:text-6xl">We believe in the potential of people&apos;s creative challenges</h2>
          <p className="mt-8 text-base leading-relaxed text-slate-700">青海は人の創造的な挑戦の可能性を信じています。</p>
        </div>
      </section>

      <Footer />

      {/* Stripe domain verification code */}
      <div className="mx-auto max-w-5xl px-4 pb-4">
        <p className="text-[11px] text-slate-400">mjuaR5</p>
      </div>
    </div>
  );
}
