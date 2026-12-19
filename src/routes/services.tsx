import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/services')({ component: Services })

const plan1Apply = [
  'De Anza 國際學生申請',
  '英文程度與入學時間規劃',
  'I-20 相關流程協助',
  'F-1 簽證：SEVIS、DS-160 填寫指導',
  'AIT 面試準備與一次模擬面試',
  '赴美前重要文件提醒',
  'Homestay 寄宿家庭安排',
]

const plan1Landing = [
  'SFO（舊金山機場）首次抵美接機',
  '陪同辦手機門號、銀行開戶',
  '校外租屋搜尋與比較',
  '校園與資源熟悉（1.5 小時）',
  '生活環境與採買外出（1.5 小時）',
  '第一學期選課指導',
  '第一學期每兩週一次 30～45 分鐘一對一諮詢，關於生活、美國文化，以及學校課業',
  '家長群組：每次諮詢後回報重點',
  '緊急聯絡人',
]

const stage2 = [
  '定期檢視成績、GPA 與已修學分',
  '選校與主修策略，含備選主修',
  '每學期確認可轉學分、調整修課',
  'GPA 提升，避開被當、退課、重修',
  '評估 TAG 資格與策略',
  '社團、實習、活動經歷規劃',
  '定期每個月一對一的 45 分鐘諮詢',
]

const plan3 = [
  '確認申請學校與主修組合',
  '修課紀錄、活動經歷整理',
  'PIQ 個人短文（4 篇）：從選題到多輪修改',
  '送件前完整檢查',
  '錄取分析與選校建議',
]

const journey = [
  { id: 'stage-1', num: '01', title: '出國前＋落地', when: '簽約起至抵美後第一學期', plans: '方案1' },
  { id: 'stage-2', num: '02', title: '在校轉學規劃', when: '約 1.5 年', plans: '方案2' },
  { id: 'stage-3', num: '03', title: '轉學申請', when: '約 3 個月', plans: '方案3' },
]

function Bullets({ items, dark = false, cols = 1 }: { items: string[]; dark?: boolean; cols?: 1 | 2 }) {
  return (
    <ul className={`m-0 list-none p-0 grid gap-x-10 gap-y-4 ${cols === 2 ? 'md:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-lg leading-relaxed md:text-xl ${dark ? 'text-cream/85' : 'text-ink'}`}>
          <span className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function AskPrice({ plan }: { plan: string }) {
  return (
    <div className="mt-10 flex flex-col items-start gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
      <p className="m-0 text-lg text-ink opacity-80">想了解{plan}的費用？</p>
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-lg font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-gold-deep"
      >
        詢問費用 →
      </Link>
    </div>
  )
}

function Stage({
  id,
  num,
  title,
  desc,
  alt = false,
  children,
}: {
  id: string
  num: string
  title: string
  desc: string
  alt?: boolean
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-4 py-20 ${alt ? 'bg-[#FAF9F6]' : ''}`}>
      <div className="page-wrap">
        <div className="mb-10 flex items-end gap-5">
          <span className="font-serif text-6xl font-bold leading-none text-gold/30 sm:text-7xl">{num}</span>
          <div>
            <p className="m-0 mb-1 text-base font-bold tracking-widest text-gold sm:text-lg">方案{Number(num)}</p>
            <h2 className="m-0 font-serif text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
          </div>
        </div>
        <p className="mb-10 max-w-4xl text-lg leading-relaxed text-ink md:text-xl">{desc}</p>
        {children}
      </div>
    </section>
  )
}

function Services() {
  return (
    <main className="pb-20">
      {/* Hero: one headline */}
      <section className="bg-cream-alt px-4 pt-20 pb-16 text-center">
        <div className="page-wrap">
          <p className="mb-4 text-sm font-bold tracking-[0.2em] text-gold">初行・一條龍服務</p>
          <h1 className="mb-6 font-serif text-4xl font-bold tracking-tight text-ink sm:text-6xl">
            從出國前，一路陪到轉學
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-ink opacity-90">
            三個階段，各自是獨立的方案。
            <br className="hidden sm:block" />
            可以只選需要的階段，也可以從頭到尾全程陪伴。
          </p>

          {/* Journey */}
          <div className="relative mx-auto mt-14 max-w-4xl">
            <div className="absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-gold/30 md:block" />
            <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
              {journey.map(({ id, num, title, when, plans }) => (
                <a key={id} href={`#${id}`} className="group flex flex-col items-center no-underline">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold font-serif text-xl font-bold text-white shadow-lg ring-8 ring-cream-alt transition group-hover:scale-110">
                    {num}
                  </span>
                  <span className="font-serif text-2xl font-bold text-ink">{title}</span>
                  <span className="mt-1 text-base text-ink opacity-80">服務時間：{when}</span>
                  <span className="mt-3 rounded-full border border-gold/40 bg-white px-4 py-1 text-base font-bold text-gold">
                    {plans}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stage 1 */}
      <Stage
        id="stage-1"
        num="01"
        title="出國前＋落地"
        desc="從申請、簽證到抵達美國後的生活安頓，一個方案全部包辦，陪孩子把第一個學期走穩。"
      >
        <div className="overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-sm">
          <div className="p-8 sm:p-12">
            <p className="mb-8 inline-flex items-center gap-2 rounded-full bg-gold/10 text-ink px-5 py-2 text-base font-bold md:text-lg">
              <span className="text-gold">服務時間</span>簽約起至抵達美國後第一學期結束
            </p>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <p className="mb-5 border-b border-black/10 pb-3 text-xl font-bold text-gold">出國前：申請與簽證</p>
                <Bullets items={plan1Apply} />
              </div>
              <div>
                <p className="mb-5 border-b border-black/10 pb-3 text-xl font-bold text-gold">抵美後：落地陪跑</p>
                <Bullets items={plan1Landing} />
              </div>
            </div>
            <AskPrice plan="方案1" />
          </div>
        </div>
      </Stage>

      {/* Stage 2 */}
      <Stage
        id="stage-2"
        num="02"
        title="在校 2 年轉學規劃"
        desc="在社區大學的兩年，定期追蹤成績與學分，提早規劃選校與主修，為轉學打好基礎。"
        alt
      >
        <div className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-sm sm:p-12">
          <p className="mb-8 inline-flex items-center gap-2 rounded-full bg-gold/10 text-ink px-5 py-2 text-base font-bold md:text-lg">
              <span className="text-gold">服務時間</span>約 1.5 年（第二學期起至轉學申請前）
            </p>
          <Bullets items={stage2} cols={2} />
          <AskPrice plan="方案2" />
        </div>
      </Stage>

      {/* Stage 3 */}
      <Stage
        id="stage-3"
        num="03"
        title="轉學申請"
        desc="申請前的最後幾個月最關鍵：選校、PIQ、送件，一步一步陪你完成。"
      >
        <div className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-sm sm:p-12">
          <p className="mb-8 inline-flex items-center gap-2 rounded-full bg-gold/10 text-ink px-5 py-2 text-base font-bold md:text-lg">
              <span className="text-gold">服務時間</span>約 3 個月（9 月起，至 11 月 30 日送件截止）
            </p>
          <Bullets items={plan3} cols={2} />
          <AskPrice plan="方案3" />

          <div className="mt-10 rounded-2xl bg-ink px-6 py-10 text-center sm:px-10 sm:py-12">
            <h3 className="m-0 mb-6 font-serif text-3xl font-bold tracking-[0.2em] text-gold sm:text-4xl">指導成果</h3>
            <p className="mx-auto mt-0 mb-8 max-w-3xl text-xl leading-relaxed text-white">
              初行配合多位資深指導老師，擁有 12 年升學輔導經驗，已成功輔導超過 800 位學生，錄取超過 60 所大學。
            </p>
            <div className="mx-auto mb-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-white/5 px-2 py-4 text-center sm:p-5">
                <p className="m-0 font-serif text-3xl font-bold text-gold sm:text-5xl">12<span className="text-2xl"> 年</span></p>
                <p className="m-0 mt-1 text-sm text-cream/80 sm:text-base">輔導經驗</p>
              </div>
              <div className="rounded-2xl bg-white/5 px-2 py-4 text-center sm:p-5">
                <p className="m-0 font-serif text-3xl font-bold text-gold sm:text-5xl">800<span className="text-2xl">+</span></p>
                <p className="m-0 mt-1 text-sm text-cream/80 sm:text-base">位學生</p>
              </div>
              <div className="rounded-2xl bg-white/5 px-2 py-4 text-center sm:p-5">
                <p className="m-0 font-serif text-3xl font-bold text-gold sm:text-5xl">60<span className="text-2xl">+</span></p>
                <p className="m-0 mt-1 text-sm text-cream/80 sm:text-base">所大學錄取</p>
              </div>
            </div>
            <div className="mx-auto mb-8 h-px max-w-xl bg-white/10" />
            <p className="mx-auto mt-0 mb-6 max-w-3xl text-xl leading-relaxed text-white">協助學生成功申請進入哥倫比亞大學、紐約大學、波士頓大學、加州大學系列等世界名校：</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Columbia 哥倫比亞大學', 'NYU 紐約大學', 'Boston University 波士頓大學', 'Cornell 康乃爾大學', 'UC Berkeley 加州大學柏克萊分校', 'UCLA 加州大學洛杉磯分校', 'UC San Diego 加州大學聖地牙哥分校', 'UC Davis 加州大學戴維斯分校', 'UC Irvine 加州大學爾灣分校'].map((school) => (
                <span key={school} className="rounded-full border border-gold/50 bg-gold/15 px-5 py-2 font-serif text-lg font-bold text-white">
                  {school}
                </span>
              ))}
              <span className="basis-full pt-2 text-lg text-cream/80">以及更多世界名校</span>
            </div>
          </div>
        </div>
      </Stage>

      {/* Fees + CTA */}
      <section className="page-wrap px-4 pt-8 pb-20">
        <div className="relative overflow-hidden rounded-[3rem] bg-gold p-12 text-center text-white shadow-2xl shadow-gold/20 sm:p-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-50" />
          <div className="relative z-10">
            <h2 className="mb-6 font-serif text-3xl font-bold sm:text-5xl">每個階段，費用不同</h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white sm:text-xl">
              可以單選一個階段，也可以全程陪伴，並可分階段付款。
              <br className="hidden sm:block" />
              歡迎預約免費諮詢，一起找出最適合孩子的方案。
            </p>
            <Link
              to="/contact"
              className="rounded-full bg-white px-12 py-5 text-xl font-bold text-gold no-underline shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              預約免費諮詢
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
