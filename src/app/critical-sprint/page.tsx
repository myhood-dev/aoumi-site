import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionLabel } from "@/components/CommerceContent";

export const metadata: Metadata = {
  title: "クリティカルスプリント | 青海株式会社",
  description: "創業直後の20〜30代の起業家、アトツギ・第二創業に挑む経営者へ。飲食店、美容サロン、ジム、自動車販売などの店舗ビジネスを中心に、集客・販売・顧客体験・採用・AI活用を支援。法人初回30分無料、スポット相談90分11,000円。"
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
  {en:"Marketing & Sales",title:"マーケティング・販売",items:["集客戦略・予約・購入導線","SNS・動画・コンテンツ","ブランド・プロモーション設計"],outcome:"認知から予約・来店・購入までの導線と改善施策が明確になる。"},
  {en:"Employer Branding",title:"採用・組織の魅力設計",items:["若手採用の戦略設計","企業の魅力の言語化","採用コンテンツ・導線改善"],outcome:"若手に伝わる採用の軸と企業の魅力が整理される。"},
  {en:"Co-Creation",title:"共創・コミュニティ",items:["イベント・共創企画","企業と若手の接点づくり","実践機会・コミュニティ設計"],outcome:"イベントや共創企画の実施、新たな事業機会につなげる。"},
  {en:"AI & Product",title:"AI活用・プロダクト開発",items:["AIによる業務効率化","業務アプリ・Webサービス","MVP開発・自動化"],outcome:"業務改善や新しいサービスの具体案を実装に移す。"}
];

const challenges = [
  ["01", "新規のお客様が、なかなか増えない。", "紹介や常連客への依存が大きく、SNS・検索・広告から予約や来店につなげられていない。"],
  ["02", "新規事業が、構想で止まっている。", "顧客や収益モデルの仮説を整理し、実際の市場で検証したい。"],
  ["03", "来店しても、購入や再来店につながらない。", "予約から接客、購入、アフターフォローまでの顧客体験を見直し、成約率やリピート率を改善したい。"],
  ["04", "AIを、事業に活かせていない。", "業務効率化や新しい顧客体験につなげる具体的な方法がわからない。"],
  ["05", "若手に、企業の魅力が伝わらない。", "採用の見せ方や応募までの導線、入社前の接点に課題がある。"],
  ["06", "顧客体験や社外との接点を改善したい。", "店舗・サービス体験を見直したい。イベントや共創企画を形にしたい。"]
];
const industries = [
  {en:"Food & Beverage",title:"飲食店・カフェ",examples:"レストラン、居酒屋、カフェ、菓子店、複数店舗の飲食企業など",support:"メニュー・価格設計、SNSやGoogleマップからの集客、予約・来店導線、再来店施策。"},
  {en:"Beauty & Wellness",title:"美容・サロン",examples:"美容室、理容室、ネイル・まつ毛サロン、エステなど",support:"新規予約の獲得、指名・再来店の促進、施術メニューや価格設計、採用広報。"},
  {en:"Fitness & Sports",title:"ジム・フィットネス",examples:"パーソナルジム、フィットネスクラブ、ピラティス・ヨガスタジオなど",support:"体験予約から入会までの改善、会員継続施策、料金プランやSNS発信。"},
  {en:"Automotive Retail",title:"自動車販売・カーサービス",examples:"新車・中古車販売店、地域ディーラー、カー用品・整備店など",support:"来店・商談予約の獲得、車両・サービスの魅力発信、接客から成約・再来店までの改善。"},
  {en:"Retail & Lifestyle",title:"小売・専門店",examples:"アパレル、雑貨、生活用品、地域の専門店・多店舗企業など",support:"店舗コンセプト、購買導線、商品訴求、SNS・EC連携、リピーター施策。"},
  {en:"Hospitality & Local Services",title:"宿泊・地域サービス",examples:"ホテル、旅館、体験施設、スクールなど",support:"予約導線の改善、体験価値の設計、地域の集客・販促、新サービス企画。"}
];
const casePhotos: Record<string, string> = {
  "hero": "https://images.unsplash.com/photo-1770012117402-853655541b9b?auto=format&fit=max&w=1200&q=85",
  "barber": "https://images.unsplash.com/photo-1675599193884-38c7a5ceecbc?auto=format&fit=crop&w=1000&q=85",
  "patisserie": "https://images.unsplash.com/photo-1732338033912-20b9de02f6fe?auto=format&fit=crop&w=1000&q=85",
  "auto-service": "https://images.unsplash.com/photo-1792793178803-455e5a544867?auto=format&fit=crop&w=1000&q=85",
  "interior": "https://images.unsplash.com/photo-1782177388316-7546da332c3a?auto=format&fit=crop&w=1000&q=85"
};
const cases = [
  {id:"barber",en:"BARBER / BEAUTY",title:"理容院",headline:"売上が約3倍規模に",intro:"地域の理容院における店舗集客の改善。",actions:["Googleマップを活用した店舗情報・集客導線の最適化","Instagram運用と店舗への来店導線の改善"],result:"支援を通じて売上が約3倍規模に増加。",note:"代表者の当時の把握に基づく概数。比較期間・集計条件は未確認です。"},
  {id:"patisserie",en:"FOOD & SWEETS",title:"名古屋の洋菓子店",headline:"20〜30名規模の参加型企画",intro:"SNSを活用し、お客様と店舗が直接つながる独自企画を支援。",actions:["参加型企画の立案・実行伴走","従業員が考案したケーキの企画・実行支援"],result:"20〜30名規模の参加者を集める企画を実現。従業員発案のケーキ施策も実行。",note:""},
  {id:"auto-service",en:"AUTOMOTIVE SERVICE",title:"自動車整備工場",headline:"県外からの来店につながる導線",intro:"三重県桑名市の自動車整備工場におけるデジタル集客の改善。",actions:["Googleマップによる店舗集客の最適化","Instagram運用・情報発信の支援"],result:"Googleマップ経由の集客が増加。Instagramを通じ、山口県や大阪府など遠方からの来店につながった。",note:""},
  {id:"interior",en:"INTERIOR & LIFESTYLE",title:"インテリア事業",headline:"戦略から店舗・ECの実行まで",intro:"インテリア事業の初期段階から、事業と店舗の全体設計に関与。",actions:["事業戦略・店舗全体の設計","Web・EC展開、SNSとSNS広告の集客導線構築","マルシェ出店などの実行支援"],result:"店舗とオンライン双方を含む事業づくりを横断的に支援。",note:"支援範囲の紹介であり、売上等の定量成果は掲載していません。"}
];

const process = [["課題の特定","現状・顧客・目標を整理する。"],["戦略の設計","仮説と優先順位を決める。"],["施策の実行","合意した範囲で制作・開発・検証する。"],["検証・改善","結果から次の一手を決める。"]];
const faq = [
  ["何を相談すればよいか整理できていなくても大丈夫ですか？","はい。現状と目指す状態をお聞きし、課題を整理するところから始めます。"],
  ["法人向け初回無料相談では何をしますか？","30分のオンライン面談で課題、支援の適合性、予算や進め方を確認します。具体的な戦略立案や制作は有料プランで行います。"],
  ["個人でも依頼できますか？","起業志望者・個人事業主・若手経営者向けに90分11,000円（税込）のスポット相談を用意しています。"],
  ["戦略だけでなく制作や実行も依頼できますか？","はい。実行支援スプリントでは、合意した範囲で制作・開発・施策実行を行います。"],
  ["アトツギや創業直後でも相談できますか？","はい。創業期の事業設計・初期顧客獲得から、承継前後の新規事業・ブランド開発までご相談いただけます。年齢や業種は一律の条件ではありません。"],
  ["成果報酬での依頼は可能ですか？","案件に応じて、固定報酬と一部成果報酬を組み合わせる契約も可能です。対象となる成果、計測方法、報酬条件、契約期間は事前に個別に合意します。"],
  ["長期契約は必要ですか？","単発相談や短期プロジェクトから開始できます。継続伴走の契約期間は個別にご相談ください。"],
  ["売上などの成果は保証されますか？","目標と評価指標を事前に合意し、成果に向けて検証と改善を進めます。売上・予約・来店などの結果を一律に保証するものではありませんが、案件によっては固定報酬と一部成果報酬を組み合わせた契約もご相談いただけます。"]
];
const consultation = "/contact?service=corporate";
const spot = "/contact?service=spot";
export default function CriticalSprintPage() {
  return (
    <>
      <Header activePage="critical-sprint" />
      <main>
        <section className="sprint-dark relative isolate overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-16 md:px-10 md:pb-14 md:pt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div>
            <p className="text-xs font-semibold tracking-[.24em] text-teal-300">クリティカルスプリント / CRITICAL SPRINT</p>
            <p className="mt-8 text-sm font-medium text-slate-300">創業・第二創業に挑む経営者のための事業開発支援</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">企業の可能性を、<br/>事業の前進に。</h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white">ゼロから事業をつくる人も、<br/>受け継いだ事業を進化させる人も。</p>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">創業期の若手起業家には、最初の顧客と売上をつくる支援を。店舗経営者やアトツギには、新規来店、予約・成約率、リピート率の改善、新店舗や新サービスの立ち上げを。戦略の設計から実行まで伴走します。</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={consultation} className="rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 hover:bg-teal-100">法人向け初回無料相談 →</Link>
              <Link href={spot} className="rounded-full border border-white/50 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10">個人向けスポット相談 →</Link>
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-300">法人初回30分無料 ／ 個人90分11,000円（税込） ／ オンライン対応</p><a href="#customers" className="mt-6 inline-block text-sm font-medium text-teal-200 underline underline-offset-4">対象となる経営者・業界を見る ↓</a><a href="#cases" className="ml-5 mt-6 inline-block text-sm font-medium text-teal-200 underline underline-offset-4">支援実績を見る ↓</a>
            </div>
            <figure className="min-w-0">
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-[#142729] p-2 md:p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1770012117402-853655541b9b?auto=format&fit=max&w=1200&q=85" alt="店舗で働くバリスタとカフェの店内を表すイメージ" className="mx-auto block h-auto max-h-[440px] w-full rounded-2xl object-contain" fetchPriority="high" />
              </div>
              <figcaption className="mt-2 text-right text-xs text-slate-300">店舗ビジネスのイメージ写真</figcaption>
            </figure>
          </div>
          <div className="mx-auto max-w-7xl px-5 pb-9 md:px-10 md:pb-12">
            <div className="rounded-2xl border border-white/20 bg-[#0e2527]/85 p-5 backdrop-blur md:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="text-lg font-bold text-white">支援実績（一部抜粋）</h2><span className="text-xs text-slate-300">代表者の個人事業時代の支援実績</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {cases.map((item)=><a key={item.id} href={"#"+item.id} className="rounded-xl border border-white/15 bg-white/5 p-4 transition hover:bg-white/10"><p className="text-xs font-medium text-teal-200">{item.title}</p><p className="mt-2 text-lg font-semibold leading-snug text-white">{item.headline}</p><span className="mt-3 inline-block text-xs text-slate-300">事例を見る →</span></a>)}
              </div>
              <p className="mt-4 text-xs leading-6 text-slate-300">理容院の売上は当時の把握に基づく概数で、比較期間・集計条件は未確認です。写真は実際の支援先ではありません。</p>
            </div>
          </div>
        </section>
        <section id="case-overview" className="border-b border-slate-200 bg-[#f4f7f7]">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-5"><div><SectionLabel>Case studies</SectionLabel><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">支援実績・事例</h2><p className="mt-4 text-sm leading-7 text-slate-600">店舗集客、販売、企画、事業づくり。代表者の個人事業時代の支援実績を紹介します。</p></div><a href="#cases" className="rounded-full border border-teal-800 px-5 py-3 text-sm font-semibold text-teal-900 hover:bg-teal-50">詳細事例を見る ↓</a></div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cases.map((item,i)=><a key={item.id} href={"#"+item.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-md"><div className="relative aspect-[16/10] overflow-hidden bg-teal-50"><div aria-hidden="true" className="absolute inset-0 bg-cover bg-center transition group-hover:scale-105" style={{backgroundImage:`url("${casePhotos[item.id]}")`}}/><span className="absolute bottom-2 right-2 rounded bg-white/90 px-2 py-1 text-[10px] text-slate-700">イメージ画像</span></div><div className="p-5"><p className="text-xs font-semibold text-teal-800">CASE 0{i+1} / {item.title}</p><h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900">{item.headline}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.result}</p>{item.id==="barber" && <p className="mt-2 text-[11px] leading-5 text-slate-500">当時の把握に基づく概数</p>}<span className="mt-4 inline-block text-sm font-semibold text-teal-800">詳細を見る →</span></div></a>)}</div>
            <p className="mt-5 text-xs leading-6 text-slate-500">画像は業種を表現したイメージで、実際の支援先ではありません。事例は青海株式会社設立前の代表者の支援経験です。</p>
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
              <div className="mt-7 border-t border-slate-200 pt-5"><p className="text-sm font-semibold text-teal-800">支援例</p><p className="mt-2 leading-7 text-slate-700">顧客像とサービスの設計、最初の顧客を獲得する施策、価格設定、市場検証の計画。</p><p className="mt-4 text-sm text-slate-600">スポット相談 11,000円／90分・税込</p><Link href={spot} className="ocean-button mt-5 inline-block rounded-full px-6 py-3 text-sm font-semibold text-white">スポット相談を申し込む →</Link></div>
            </article>
            <article className="sprint-dark rounded-3xl p-7 md:p-10">
              <p className="text-xs font-semibold tracking-widest text-teal-300">02 / SECOND FOUNDING</p>
              <h3 className="mt-5 text-2xl font-semibold text-white">アトツギ・第二創業期の経営者</h3>
              <p className="mt-3 text-sm font-medium text-slate-300">承継予定・承継直後の後継者、既存企業の経営者・新規事業責任者</p>
              <p className="mt-5 leading-8 text-slate-200">店舗、顧客基盤、地域での信用やブランドを活かし、集客・売上を伸ばしたい方。承継前後に限らず、店舗の開業・拡張・リニューアルにも対応します。</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-200"><li>・紹介や常連客だけに頼らず、新規来店を増やしたい。</li><li>・SNSやGoogleマップからの予約・来店を増やしたい。</li><li>・新店舗や新メニュー、新サービスを立ち上げたい。</li><li>・若手採用や店舗・サービス体験を改善したい。</li></ul>
              <div className="mt-7 border-t border-white/20 pt-5"><p className="text-sm font-semibold text-teal-300">支援例</p><p className="mt-2 leading-7 text-slate-200">店舗のコンセプト設計、集客・予約導線、接客体験、リピート施策、採用広報、業務のAI活用。</p><p className="mt-4 text-sm text-slate-300">法人初回30分無料／実行支援33万円〜・税込</p><Link href={consultation} className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-100">法人向け初回無料相談 →</Link></div>
            </article>
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">年齢・創業年数は主な対象の目安です。事業承継に関する税務・法務・株式移転ではなく、承継前後の事業づくりを支援します。</p>
        </section>
        <section className="bg-[#f4f7f7]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <SectionLabel>Focus industries</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">お客様と直接向き合う、店舗ビジネスへ。</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-600">飲食、美容、フィットネス、自動車販売など、一般消費者に商品・サービスを届けるBtoCの店舗ビジネスを重点支援領域としています。愛知・三重・岐阜を中心に、地域外からのオンライン相談も受け付けます。</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map(industry=><article key={industry.en} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7"><p className="text-xs font-semibold tracking-widest text-teal-700">{industry.en}</p><h3 className="mt-4 text-xl font-semibold text-slate-900">{industry.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{industry.examples}</p><div className="mt-auto pt-6"><div className="border-t border-slate-200 pt-4"><p className="text-xs font-semibold text-teal-800">相談・支援の例</p><p className="mt-2 text-sm leading-7 text-slate-700">{industry.support}</p></div></div></article>)}
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-600">掲載した相談例は支援の想定例です。消費者向け商品・EC・Webサービスなどの創業期のご相談も歓迎します。製造業・卸売業については、一般消費者向けの商品・サービスやブランド開発を中心にご相談ください。</p>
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
        <section id="cases" className="mx-auto max-w-7xl scroll-mt-36 px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>Case studies</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">支援実績・事例の詳細</h2>
          <p className="mt-5 max-w-3xl leading-8 text-slate-600">店舗の集客、顧客参加型企画、事業の立ち上げ。青海代表・渡辺啓太が個人事業時代に携わった支援事例をご紹介します。</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {cases.map((item,i)=><article key={item.id} id={item.id} className="flex scroll-mt-36 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="relative aspect-[16/8] bg-cover bg-center" style={{backgroundImage:`url("${casePhotos[item.id]}")`}}><span className="absolute bottom-3 right-3 rounded bg-white/90 px-2 py-1 text-xs text-slate-700">イメージ画像</span></div><div className="sprint-dark p-7 md:p-9"><p className="text-xs font-semibold tracking-widest text-teal-300">CASE 0{i+1} / {item.en}</p><h3 className="mt-4 text-sm font-medium text-slate-300">{item.title}</h3><p className="mt-3 text-2xl font-semibold leading-snug text-white md:text-3xl">{item.headline}</p></div>
              <div className="flex flex-1 flex-col p-7 md:p-9">
                <p className="text-sm leading-7 text-slate-600">{item.intro}</p>
                <p className="mt-6 text-xs font-semibold tracking-widest text-teal-800">APPROACH / 支援内容</p>
                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-700">{item.actions.map(action=><li key={action} className="flex gap-3"><span aria-hidden="true" className="text-teal-700">—</span>{action}</li>)}</ul>
                <div className="mt-auto pt-6"><div className="border-t border-slate-200 pt-5"><p className="text-xs font-semibold tracking-widest text-teal-800">RESULT / 成果・実施内容</p><p className="mt-3 font-medium leading-8 text-slate-900">{item.result}</p>{item.note && <p className="mt-3 text-xs leading-6 text-slate-500">{item.note}</p>}</div></div>
              </div>
            </article>)}
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-600">その他、和菓子店などの支援経験もあります。掲載事例は代表者の個人事業時代の実績であり、青海株式会社としての契約実績とは区別しています。支援先の名称は非公開です。個別の成果は支援条件によって異なります。</p>
          <div className="ocean-panel mt-10 rounded-3xl p-7 md:p-9"><p className="text-xs font-semibold tracking-widest text-teal-800">OWN BUSINESS / 自社事業</p><h3 className="mt-4 text-2xl font-semibold text-slate-900">自ら事業をつくる経験も、支援に。</h3><p className="mt-4 max-w-3xl leading-8 text-slate-700">青海では自社サービスの企画・開発、国内外のコマース、AIを活用した業務設計に取り組んでいます。こうした自社事業の実践も、支援の設計に活かします。</p></div>
          <Link href={consultation} className="ocean-button mt-8 inline-block rounded-full px-7 py-3 text-sm font-semibold text-white">自社の課題について相談する →</Link>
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
            <div className="mt-6 rounded-2xl border border-teal-200 bg-white p-6"><p className="text-sm font-semibold text-teal-800">固定報酬＋一部成果報酬にも対応</p><p className="mt-2 text-sm leading-7 text-slate-700">実行支援・事業伴走では、案件に応じて一部成果報酬を組み合わせた契約もご相談いただけます。成果指標・計測方法・報酬条件は個別に合意します。</p></div>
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
