import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionLabel } from "@/components/CommerceContent";

export const metadata: Metadata = {
  title: "クリティカルスプリント | 青海株式会社",
  description: "創業直後の20〜30代の起業家、アトツギ・第二創業に挑む経営者へ。製造業・食品・卸売・小売などの事業開発、販路開拓、採用、AI活用を支援。法人初回30分無料、スポット相談90分11,000円。"
};

const plans = [
  { no: "01", en: "SPOT SESSION", name: "スポット相談", price: "11,000", suffix: "円", unit: "90分・税込", target: "創業前後の20〜30代の起業家・個人事業主", desc: "事業アイデア、起業、営業、マーケティング、AI活用の悩みを整理し、次の行動を明確にします。", items: ["オンライン90分", "事前ヒアリング", "課題整理・アクションの提案"] },
  { no: "02", en: "STRATEGY SPRINT", name: "事業戦略スプリント", price: "110,000", suffix: "円〜", unit: "1プロジェクト・税込", target: "創業期の起業家・アトツギ・新規事業責任者", desc: "テーマを一つに絞り、顧客・提供価値・収益モデル・販売戦略の設計を支援します。", items: ["期間の目安：1〜2週間", "打ち合わせ2回", "戦略・施策資料の納品"] },
  { no: "03", en: "EXECUTION SPRINT", name: "実行支援スプリント", price: "330,000", suffix: "円〜", unit: "1プロジェクト・税込", target: "新規事業・販路開拓などを実行したい企業", desc: "LP制作、プロモーション企画、顧客体験・採用導線の改善、共創企画、AI業務自動化などを、合意した範囲で実行します。", items: ["期間の目安：2〜4週間", "成果物・作業範囲を事前に合意", "個別見積もり"] },
  { no: "04", en: "BUSINESS PARTNER", name: "事業伴走パートナー", price: "330,000", suffix: "円〜", unit: "月額・税込", target: "第二創業・事業拡張に挑む中小企業", desc: "経営者と連携し、事業戦略、顧客体験、マーケティング、採用・共創、AI活用を課題に応じて横断的に支援します。", items: ["定例会議・進捗確認", "合意した範囲での実行支援", "稼働範囲・契約期間は個別見積もり"] }
];

const fields = [
  {en:"Business Development",title:"事業開発",items:["新規事業の立ち上げ","事業戦略・収益モデル設計","商品企画・市場検証"],outcome:"事業仮説を具体化し、市場での検証に進める。"},
  {en:"Customer Experience",title:"顧客体験の設計",items:["店舗・サービス体験の改善","顧客導線の設計","顧客接点の価値向上"],outcome:"顧客体験と購買導線の改善案が形になる。"},
  {en:"Marketing & Sales",title:"マーケティング・販売",items:["販売戦略・販路開拓","SNS・動画・コンテンツ","ブランド・プロモーション設計"],outcome:"顧客に響く訴求と販売戦略が明確になる。"},
  {en:"Employer Branding",title:"採用・組織の魅力設計",items:["若手採用の戦略設計","企業の魅力の言語化","採用コンテンツ・導線改善"],outcome:"若手に伝わる採用の軸と企業の魅力が整理される。"},
  {en:"Co-Creation",title:"共創・コミュニティ",items:["イベント・共創企画","企業と若手の接点づくり","実践機会・コミュニティ設計"],outcome:"イベントや共創企画の実施、新たな事業機会につなげる。"},
  {en:"AI & Product",title:"AI活用・プロダクト開発",items:["AIによる業務効率化","業務アプリ・Webサービス","MVP開発・自動化"],outcome:"業務改善や新しいサービスの具体案を実装に移す。"}
];

const challenges = [
  ["01", "商品はあるのに、売上が伸びない。", "新規顧客を獲得する仕組みがなく、既存の取引先や紹介に依存している。"],
  ["02", "新規事業が、構想で止まっている。", "顧客や収益モデルの仮説を整理し、実際の市場で検証したい。"],
  ["03", "販路や発信が、広がらない。", "SNS・広告・ECを活用したいが、戦略や実行する人材が足りない。"],
  ["04", "AIを、事業に活かせていない。", "業務効率化や新しい顧客体験につなげる具体的な方法がわからない。"],
  ["05", "若手に、企業の魅力が伝わらない。", "採用の見せ方や応募までの導線、入社前の接点に課題がある。"],
  ["06", "顧客体験や社外との接点を改善したい。", "店舗・サービス体験を見直したい。イベントや共創企画を形にしたい。"]
];
const industries = [
  {en:"Manufacturing",title:"製造業・部品メーカー",examples:"金属加工、機械部品、樹脂加工、OEMメーカーなど",support:"自社技術を活かした新商品企画、BtoBの販路開拓、採用広報。"},
  {en:"Food & Beverage",title:"食品製造・食品商社",examples:"加工食品、菓子、調味料、地域の食品メーカーなど",support:"自社ブランドの企画、EC販売、商品訴求や海外市場の検証。"},
  {en:"Wholesale & Trading",title:"卸売・専門商社",examples:"食品卸、生活用品卸、資材・工具の専門商社など",support:"卸売以外の収益源づくり、D2C・ECへの展開、販売業務の改善。"},
  {en:"Craft & Lifestyle",title:"工芸・生活用品メーカー",examples:"日用品、雑貨、伝統工芸、インテリア用品など",support:"商品の価値の言語化、ブランド設計、国内外の新しい販路。"},
  {en:"Retail",title:"小売・専門店",examples:"地域の小売店、専門店、複数店舗を運営する企業など",support:"店舗体験・購買導線の改善、SNS発信、ECとの連携。"},
  {en:"Hospitality & Services",title:"飲食・宿泊・地域サービス",examples:"飲食店、旅館・ホテル、地域密着型サービスなど",support:"顧客体験の設計、商品・サービス企画、集客施策や業務改善。"}
];
const process = [["課題の特定","現状・顧客・目標を整理する。"],["戦略の設計","仮説と優先順位を決める。"],["施策の実行","合意した範囲で制作・開発・検証する。"],["検証・改善","結果から次の一手を決める。"]];
const faq = [
  ["何を相談すればよいか整理できていなくても大丈夫ですか？","はい。現状と目指す状態をお聞きし、課題を整理するところから始めます。"],
  ["法人向け初回無料相談では何をしますか？","30分のオンライン面談で課題、支援の適合性、予算や進め方を確認します。具体的な戦略立案や制作は有料プランで行います。"],
  ["個人でも依頼できますか？","起業志望者・個人事業主・若手経営者向けに90分11,000円（税込）のスポット相談を用意しています。"],
  ["戦略だけでなく制作や実行も依頼できますか？","はい。実行支援スプリントでは、合意した範囲で制作・開発・施策実行を行います。"],
  ["アトツギや創業直後でも相談できますか？","はい。創業期の事業設計・初期顧客獲得から、承継前後の新規事業・ブランド開発までご相談いただけます。年齢や業種は一律の条件ではありません。"],
  ["長期契約は必要ですか？","単発相談や短期プロジェクトから開始できます。継続伴走の契約期間は個別にご相談ください。"],
  ["売上などの成果は保証されますか？","成果を保証するサービスではありません。目標・作業範囲・成果物を事前に合意し、検証と改善を進めます。"]
];
const consultation = "/contact?service=corporate";
const spot = "/contact?service=spot";
export default function CriticalSprintPage() {
  return (
    <>
      <Header activePage="critical-sprint" />
      <main>
        <section className="sprint-dark relative isolate overflow-hidden">
          <svg aria-hidden="true" viewBox="0 0 640 500" className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-full w-auto opacity-60 md:right-0" fill="none">
            {Array.from({length:18},(_,i)=><path key={i} d={`M${i*16-100} 520 Q${170+i*12} ${420-i*20} ${650-i*8} ${-60+i*18}`} stroke={i%2?"#2dd4bf":"#38bdf8"} strokeWidth=".8" opacity={.12+i*.025}/>)}
          </svg>
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
            <p className="text-xs font-semibold tracking-[.24em] text-teal-300">CRITICAL SPRINT — BY AOUMI</p>
            <p className="mt-8 text-sm font-medium text-slate-300">創業・第二創業に挑む経営者のための事業開発支援</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">企業の可能性を、<br/>事業の前進に。</h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white">ゼロから事業をつくる人も、<br/>受け継いだ事業を進化させる人も。</p>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">創業期の若手起業家には、最初の顧客と売上をつくる支援を。アトツギや地域企業の経営者には、自社ブランド、新規事業、販路開拓など、既存の経営資源を活かした次の成長を。戦略の設計から実行まで伴走します。</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={consultation} className="rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 hover:bg-teal-100">法人向け初回無料相談 →</Link>
              <Link href={spot} className="rounded-full border border-white/50 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10">個人向けスポット相談 →</Link>
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-300">法人初回30分無料 ／ 個人90分11,000円（税込） ／ オンライン対応</p><a href="#customers" className="mt-6 inline-block text-sm font-medium text-teal-200 underline underline-offset-4">対象となる経営者・業界を見る ↓</a>
          </div>
        </section>
        <section id="customers" className="mx-auto max-w-7xl scroll-mt-36 px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>Who we support</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">創業と第二創業。<br/>こんな経営者の方へ。</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 p-7 md:p-10">
              <p className="text-xs font-semibold tracking-widest text-teal-700">01 / FIRST FOUNDING</p>
              <h3 className="mt-5 text-2xl font-semibold text-slate-900">創業期の若手起業家</h3>
              <p className="mt-3 text-sm font-medium text-slate-600">20〜30代を中心に、創業準備中〜創業3年程度の方</p>
              <p className="mt-5 leading-8 text-slate-700">専門技術や事業アイデアはあるものの、営業や経営の経験が少なく、何から優先するか悩んでいる方。</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-700"><li>・独立したばかりで、最初の顧客を獲得したい。</li><li>・アプリやサービスを作ったが、売り方が定まらない。</li><li>・受託から自社事業へ展開したい。</li><li>・価格設定や営業方法、次の一手を整理したい。</li></ul>
              <div className="mt-7 border-t border-slate-200 pt-5"><p className="text-sm font-semibold text-teal-800">支援例</p><p className="mt-2 leading-7 text-slate-700">顧客像とサービスの設計、初期営業リスト・営業方針の整理、価格設定、市場検証の計画。</p><p className="mt-4 text-sm text-slate-600">スポット相談 11,000円／90分・税込</p><Link href={spot} className="ocean-button mt-5 inline-block rounded-full px-6 py-3 text-sm font-semibold text-white">スポット相談を申し込む →</Link></div>
            </article>
            <article className="sprint-dark rounded-3xl p-7 md:p-10">
              <p className="text-xs font-semibold tracking-widest text-teal-300">02 / SECOND FOUNDING</p>
              <h3 className="mt-5 text-2xl font-semibold text-white">アトツギ・第二創業期の経営者</h3>
              <p className="mt-3 text-sm font-medium text-slate-300">承継予定・承継直後の後継者、既存企業の経営者・新規事業責任者</p>
              <p className="mt-5 leading-8 text-slate-200">技術、設備、商品、顧客基盤を受け継ぎ、自分の代で新たな収益源や事業をつくりたい方。</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-200"><li>・下請けや既存取引先への依存を減らしたい。</li><li>・自社ブランドやEC、海外販売に挑戦したい。</li><li>・新規事業を任せられる人材が社内にいない。</li><li>・若手採用や店舗・サービス体験を改善したい。</li></ul>
              <div className="mt-7 border-t border-white/20 pt-5"><p className="text-sm font-semibold text-teal-300">支援例</p><p className="mt-2 leading-7 text-slate-200">既存資産を活かした商品企画、ブランド立ち上げ、販路開拓、採用広報、業務のAI活用。</p><p className="mt-4 text-sm text-slate-300">法人初回30分無料／実行支援33万円〜・税込</p><Link href={consultation} className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-100">法人向け初回無料相談 →</Link></div>
            </article>
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">年齢・創業年数は主な対象の目安です。事業承継に関する税務・法務・株式移転ではなく、承継前後の事業づくりを支援します。</p>
        </section>
        <section className="bg-[#f4f7f7]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <SectionLabel>Focus industries</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">商品・技術を持つ企業の、次の成長へ。</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-600">愛知・三重・岐阜などの地域企業を中心に、ものづくりと流通に関わる業界を重点支援領域としています。オンラインで地域外からのご相談も受け付けます。</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map(industry=><article key={industry.en} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7"><p className="text-xs font-semibold tracking-widest text-teal-700">{industry.en}</p><h3 className="mt-4 text-xl font-semibold text-slate-900">{industry.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{industry.examples}</p><div className="mt-auto pt-6"><div className="border-t border-slate-200 pt-4"><p className="text-xs font-semibold text-teal-800">相談・支援の例</p><p className="mt-2 text-sm leading-7 text-slate-700">{industry.support}</p></div></div></article>)}
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-600">掲載した業界・相談例は支援方針と想定例であり、個別の受託実績を示すものではありません。IT・Webサービス、専門サービスなどの創業期のご相談も歓迎します。</p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>Your challenges</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">事業の成長を止めているものは、何か。</h2>
          <div className="mt-12 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2">{challenges.map(([no,title,detail])=><article key={no} className="bg-white p-7 md:p-10"><span className="text-3xl font-light text-cyan-700">{no}</span><h3 className="mt-5 text-xl font-semibold text-slate-900">{title}</h3><p className="mt-4 leading-8 text-slate-600">{detail}</p></article>)}</div>
        </section>
        <section className="ocean-panel"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>Our approach</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">考えるだけで、終わらない。</h2>
          <p className="mt-5 max-w-3xl leading-8 text-slate-700">企業が持つ価値を発掘し、顧客・人材・市場に届く仕組みを設計し、実装する。単なるアドバイスにとどまらず、現場に近い場所で一緒に整理し、形にして、前に進めます。長期契約を前提とせず、必要な支援を必要な期間だけ。</p>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{process.map(([title,detail],i)=><li key={title} className="rounded-2xl border border-teal-900/10 bg-white/80 p-6"><span className="text-3xl font-light text-teal-700">0{i+1}</span><h3 className="mt-6 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{detail}</p></li>)}</ol>
        </div></section>
        <section className="sprint-dark"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <p className="text-xs font-semibold tracking-[.24em] text-teal-300">EXPERTISE</p>
          <h2 className="mt-5 text-3xl font-semibold text-white md:text-5xl">事業を動かす、6つの専門領域。</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{fields.map((field,i)=><article key={field.en} className="flex flex-col rounded-2xl border border-white/15 bg-white/[.05] p-7"><span className="text-xs font-semibold tracking-widest text-teal-300">0{i+1} / {field.en}</span><h3 className="mt-5 text-xl font-semibold text-white">{field.title}</h3><ul className="mt-5 space-y-3 text-sm leading-7 text-slate-200">{field.items.map(item=><li key={item} className="flex gap-3"><span aria-hidden="true" className="text-teal-300">—</span>{item}</li>)}</ul><div className="mt-auto pt-6"><div className="border-t border-white/20 pt-5"><p className="text-xs font-semibold text-teal-300">目指す成果</p><p className="mt-2 text-sm leading-7 text-slate-200">{field.outcome}</p></div></div></article>)}</div>
        </div></section>
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>Experience</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold text-slate-900 md:text-5xl">実践から、支援へ。</h2>
          <p className="mt-5 max-w-3xl leading-8 text-slate-600">青海のこれまでの取り組みと、自社事業の経験を支援に活かします。</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 p-8"><p className="text-xs font-semibold tracking-widest text-teal-700">CLIENT SUPPORT / 支援経験</p><h3 className="mt-5 text-2xl font-semibold">地域企業の事業伴走</h3><p className="mt-4 leading-8 text-slate-600">顧客体験や事業運営に関する課題を扱う事業伴走に取り組んできました。</p></article>
            <article className="ocean-panel rounded-3xl p-8"><p className="text-xs font-semibold tracking-widest text-teal-800">OWN BUSINESS / 自社事業</p><h3 className="mt-5 text-2xl font-semibold">プロダクト開発とコマース</h3><p className="mt-4 leading-8 text-slate-700">自社サービスの企画・開発や、国内外のコマース、AIを活用した業務設計に取り組んでいます。</p></article>
          </div>
        </section>
        <section id="plans" className="scroll-mt-36 bg-[#f0f4f7]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
            <SectionLabel>Service plans</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold text-slate-900 md:text-4xl">必要な支援を、必要なだけ。</h2>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-teal-200 bg-white p-6"><div><p className="text-sm font-semibold text-teal-800">法人向け初回相談</p><p className="mt-2 text-2xl font-semibold">無料 <span className="text-sm font-normal text-slate-600">／ 30分・オンライン</span></p><p className="mt-2 text-sm text-slate-600">課題と支援範囲の確認。契約義務はありません。</p></div><Link href={consultation} className="ocean-button rounded-full px-6 py-3 text-sm font-semibold text-white">初回無料相談 →</Link></div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {plans.map(plan => (
                <article key={plan.no} className={`flex flex-col rounded-3xl border p-7 md:p-9 ${plan.no==="03"?"sprint-dark border-transparent text-white":"border-slate-200 bg-white text-slate-900"}`}>
                  <p className={`text-xs font-semibold tracking-widest ${plan.no==="03"?"text-teal-300":"text-cyan-800"}`}>{plan.no} / {plan.en}</p>
                  <h3 className="mt-4 text-2xl font-semibold">{plan.name}</h3>
                  <p className="mt-6"><span className="text-4xl font-semibold tracking-tight">{plan.price}</span><span className="text-lg font-semibold">{plan.suffix}</span></p>
                  <p className={`mt-2 text-xs ${plan.no==="03"?"text-slate-300":"text-slate-600"}`}>{plan.unit}</p>
                  <p className="mt-6 text-sm font-semibold">対象：{plan.target}</p>
                  <p className={`mt-3 leading-7 ${plan.no==="03"?"text-slate-200":"text-slate-600"}`}>{plan.desc}</p>
                  <ul className={`my-6 space-y-2 border-t pt-5 text-sm leading-6 ${plan.no==="03"?"border-white/20 text-slate-200":"border-slate-100 text-slate-700"}`}>
                    {plan.items.map(item => <li key={item} className="flex gap-3"><span aria-hidden="true" className={plan.no==="03"?"text-teal-300":"text-teal-700"}>✓</span>{item}</li>)}
                  </ul>
                  <Link href={plan.no==="01"?spot:consultation} className={`mt-auto block rounded-full px-5 py-3 text-center text-sm font-semibold ${plan.no==="03"?"bg-white text-slate-950 hover:bg-teal-100":"ocean-button text-white"}`}>{plan.no==="01"?"スポット相談を申し込む →":"このプランについて相談する →"}</Link>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-600">表示価格は税込です。事業戦略・実行支援・伴走の費用、納期、成果物、外部サービス利用料などは事前にご相談のうえ決定します。お問い合わせのみで契約や決済が成立することはありません。</p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>Your business partner</SectionLabel>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.5fr]"><div><h2 className="text-3xl font-semibold text-slate-900 md:text-5xl">誰と、事業を進めるか。</h2></div><div className="border-l-2 border-teal-500 pl-6 md:pl-10"><p className="text-sm text-slate-600">青海株式会社 代表取締役 CEO</p><h3 className="mt-3 text-3xl font-semibold">渡辺 啓太</h3><p className="mt-5 leading-8 text-slate-600">営業・マーケティング支援を経て、2023年に青海株式会社を設立。地域企業の事業伴走、デジタルプロダクト開発、コマース事業に取り組む。自ら事業をつくり、販売し、検証する立場から支援します。</p><Link href="/about" className="mt-5 inline-block text-sm font-semibold text-teal-800">会社概要を見る →</Link></div></div>
        </section>
        <section className="bg-[#f4f7f7]"><div className="mx-auto max-w-5xl px-5 py-20 md:px-10">
          <SectionLabel>Getting started</SectionLabel><h2 className="mt-5 text-3xl font-semibold">支援開始までの流れ</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">{[["お問い合わせ","希望プランと課題を送信"],["面談・条件確認","日程・支援範囲・費用を確認"],["支援開始","合意後に相談・プロジェクトを開始"]].map(([title,detail],i)=><li key={title} className="rounded-xl bg-white p-6"><span className="text-teal-700">0{i+1}</span><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p></li>)}</ol>
          <div className="mt-16"><SectionLabel>FAQ</SectionLabel><h2 className="mt-5 text-3xl font-semibold">よくある質問</h2><div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">{faq.map(([q,a])=><details key={q} className="group py-5"><summary className="cursor-pointer font-semibold text-slate-900">{q}</summary><p className="mt-4 leading-8 text-slate-600">{a}</p></details>)}</div></div>
        </div></section>
        <section className="sprint-dark"><div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <p className="text-xs font-semibold tracking-[.24em] text-teal-300">LET&apos;S MOVE FORWARD.</p>
          <h2 className="mt-5 text-4xl font-semibold text-white md:text-6xl">次の一手を、ここから。</h2>
          <p className="mt-6 max-w-2xl leading-8 text-slate-200">まずは、事業の課題をお聞かせください。</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link href={consultation} className="rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 hover:bg-teal-100">法人向け初回無料相談 →</Link><Link href={spot} className="rounded-full border border-white/50 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10">個人向けスポット相談 →</Link></div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
