import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionLabel } from "@/components/CommerceContent";

export const metadata: Metadata = {
  title: "クリティカルスプリント | 青海株式会社",
  description: "事業を、前に進める。個人のスポット相談から法人の事業戦略、実行支援、継続伴走まで。"
};

const plans = [
  { no: "01", en: "SPOT SESSION", name: "スポット相談", price: "11,000", suffix: "円", unit: "90分・税込", target: "起業志望者・個人事業主・若手経営者", desc: "事業アイデア、起業、営業、マーケティング、AI活用の悩みを整理し、次の行動を明確にします。", items: ["オンライン90分", "事前ヒアリング", "課題整理・アクションの提案"] },
  { no: "02", en: "STRATEGY SPRINT", name: "事業戦略スプリント", price: "55,000", suffix: "円", unit: "1プロジェクト・税込", target: "個人事業主・スタートアップ・中小企業", desc: "テーマを一つに絞り、顧客・提供価値・収益モデル・販売戦略の設計を支援します。", items: ["期間の目安：1〜2週間", "打ち合わせ2回", "戦略・施策資料の納品"] },
  { no: "03", en: "EXECUTION SPRINT", name: "実行支援スプリント", price: "110,000", suffix: "円〜", unit: "1プロジェクト・税込", target: "具体的な事業課題を抱える企業", desc: "LP制作、プロモーション企画、AI業務自動化、業務アプリ開発などを、合意した範囲で実行します。", items: ["期間の目安：2〜4週間", "成果物・作業範囲を事前に合意", "個別見積もり"] },
  { no: "04", en: "BUSINESS PARTNER", name: "事業伴走パートナー", price: "220,000", suffix: "円〜", unit: "月額・税込", target: "事業成長を加速させたい中小企業", desc: "経営者と連携し、事業戦略、マーケティング、販売、AI活用を横断的に支援します。", items: ["定例会議・進捗確認", "合意した範囲での実行支援", "稼働範囲・契約期間は個別見積もり"] }
];

const fields = [
  ["事業開発", "新規事業・収益モデル・市場調査"],
  ["マーケティング", "顧客分析・販売戦略・販路開拓"],
  ["ブランディング", "コンセプト・商品企画・ブランド設計"],
  ["プロモーション", "SNS・動画・広告・LP制作"],
  ["AI活用", "業務効率化・自動化・AIエージェント"],
  ["プロダクト開発", "MVP・Webサービス・業務アプリ"]
];

export default function CriticalSprintPage() {
  return (
    <>
      <Header activePage="critical-sprint" />
      <main>
        <section className="ocean-hero">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
            <SectionLabel>Critical Sprint</SectionLabel>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 md:text-7xl">事業を、前に進める。</h1>
            <p className="mt-7 max-w-2xl text-base leading-9 text-slate-700 md:text-lg">事業戦略、マーケティング、プロダクト開発、AI活用。個人や企業が抱える事業課題に対して、戦略立案から実行までを支援します。</p>
            <a href="#plans" className="ocean-button mt-9 inline-block rounded-full px-7 py-3 text-sm font-semibold text-white">サービス・料金を見る ↓</a>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <SectionLabel>Our approach</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold text-slate-900 md:text-4xl">事業をつくる側から、事業を支える。</h2>
          <p className="mt-5 max-w-3xl leading-8 text-slate-600">青海が自社の商業活動で磨く能力を、個人・企業の事業開発にも活用します。長期契約を前提とせず、課題に応じた単発相談や短期プロジェクトから始められます。</p>
        </section>
        <section id="plans" className="scroll-mt-36 bg-[#f0f4f7]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
            <SectionLabel>Service plans</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold text-slate-900 md:text-4xl">サービス・料金</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {plans.map(plan => (
                <article key={plan.no} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
                  <p className="text-xs font-semibold tracking-widest text-cyan-800">{plan.no} / {plan.en}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-900">{plan.name}</h3>
                  <p className="mt-6 text-slate-900"><span className="text-4xl font-semibold tracking-tight">{plan.price}</span><span className="text-lg font-semibold">{plan.suffix}</span></p>
                  <p className="mt-2 text-xs text-slate-600">{plan.unit}</p>
                  <p className="mt-6 text-sm font-semibold text-slate-800">対象：{plan.target}</p>
                  <p className="mt-3 leading-7 text-slate-600">{plan.desc}</p>
                  <ul className="my-6 space-y-2 border-t border-slate-100 pt-5 text-sm leading-6 text-slate-700">
                    {plan.items.map(item => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-teal-700">✓</span>{item}</li>)}
                  </ul>
                  <Link href="/contact" className="ocean-button mt-auto block rounded-full px-5 py-3 text-center text-sm font-semibold text-white">このプランについて相談する →</Link>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-600">表示価格は税込です。実行支援・伴走の費用、納期、成果物、外部サービス利用料などは事前にご相談のうえ決定します。お問い合わせのみで契約や決済が成立することはありません。</p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <SectionLabel>Expertise</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold text-slate-900">支援領域</h2>
          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map(([title, detail]) => <article key={title} className="bg-white p-7"><h3 className="text-lg font-semibold text-slate-900">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{detail}</p></article>)}
          </div>
        </section>
        <section className="ocean-panel">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
            <SectionLabel>Contact</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold text-slate-900">まずは、事業の課題をお聞かせください。</h2>
            <p className="mt-5 max-w-2xl leading-8 text-slate-700">ご希望のプランや相談内容をお問い合わせフォームにご記入ください。内容を確認し、支援範囲と進め方をご案内します。</p>
            <Link href="/contact" className="ocean-button mt-8 inline-block rounded-full px-7 py-3 text-sm font-semibold text-white">お問い合わせ →</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
