import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import StaticMetatag from '@/components/Schema/StaticMetatag'
import Image from 'next/image'

const articleLinks = {
  pib: 'https://pib.gov.in/FactsheetDetails.aspx?Id=151140',
  pibPdf:
    'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/sep/doc_9791_20260903_15141901.pdf',
  lokSabha:
    'https://eparlib.nic.in/bitstream/123456789/2981004/1/AU498_69VtP2.pdf',
  nwm: 'https://nwm.gov.in/node/52',
  modular:
    'https://www.inrainwaterharvesting.com/modular-rainwater-harvesting-system',
  calculator:
    'https://www.inrainwaterharvesting.com/rainwater-harvesting-calculator',
  website: 'https://inrainwaterharvesting.com'
}

const missions = [
  {
    number: '01',
    title: 'Catch the Rain: capture.',
    description:
      'It collects rain where it falls and sends it into storage or the ground.',
    color: 'bg-sky-50 text-sky-700'
  },
  {
    number: '02',
    title: 'Atal Bhujal Yojana (Atal Jal): manage.',
    description:
      'A ₹6,000 crore scheme that puts gram panchayats in charge of their groundwater, with 8,203 water-stressed panchayats in seven states preparing annual water budgets.',
    link: articleLinks.lokSabha,
    color: 'bg-emerald-50 text-emerald-700'
  },
  {
    number: '03',
    title: 'Jal Jeevan Mission (JJM): deliver.',
    description:
      'A tap is only as dependable as the source behind it. JJM 2.0 treats source sustainability as a core pillar, with guidelines calling for convergence with rainwater harvesting, greywater management and aquifer recharge.',
    color: 'bg-indigo-50 text-indigo-700'
  },
  {
    number: '04',
    title: 'National Water Mission (NWM): guide.',
    description:
      'One of eight missions under the National Action Plan on Climate Change, built around conserving water, minimising wastage and distributing it more equitably.',
    link: articleLinks.nwm,
    color: 'bg-amber-50 text-amber-700'
  },
  {
    number: '05',
    title: 'Amrit Sarovar: store.',
    description:
      'Nearly 69,000 of these water bodies have been built or rejuvenated to hold water and recharge aquifers.',
    color: 'bg-cyan-50 text-cyan-700'
  }
]

const benefits = [
  {
    title: 'More groundwater.',
    text: (
      <>
        A study of 23 lakh structures from the first phase of Jal Sanchay Jan
        Bhagidari estimated 2.43 billion cubic metres of groundwater recharge,
        and more than 1.5 crore recharge and storage structures have been built{' '}
        <a href={articleLinks.pib} target='_blank' rel='noreferrer'>
          (PIB)
        </a>
        . That is an estimate for one monsoon season, not a guarantee for every
        site.
      </>
    )
  },
  {
    title: 'Community ownership.',
    text: (
      <>
        The campaign follows the “3Cs”: Community, CSR and Cost, so local
        people, corporate partners and low-cost solutions work side by side{' '}
        <a href={articleLinks.pib} target='_blank' rel='noreferrer'>
          (PIB)
        </a>
        . In Korea district, Chhattisgarh, more than 1,260 farmers set aside 5%
        of their land for recharge ponds and pits, and in many villages
        groundwater rose by 3 to 4 metres{' '}
        <a href={articleLinks.pibPdf} target='_blank' rel='noreferrer'>
          (PIB)
        </a>
        .
      </>
    )
  },
  {
    title: 'Low-cost, locally suited solutions.',
    text: (
      <>
        The campaign draws on schemes such as Per Drop More Crop, CAMPA and
        Finance Commission grants, and district-level Jal Shakti Kendras offer
        technical guidance on harvesting techniques{' '}
        <a href={articleLinks.pib} target='_blank' rel='noreferrer'>
          (PIB)
        </a>
        .
      </>
    )
  }
]

const faqItems = [
  {
    question:
      'How do Catch the Rain, Jal Jeevan Mission and Atal Jal work together?',
    answer:
      'Catch the Rain captures rain, Atal Jal helps panchayats budget their groundwater, and Jal Jeevan Mission needs a sustainable source behind every tap. All three aim at long-term water security.'
  },
  {
    question: 'Can rainwater harvesting replace other water sources?',
    answer:
      'No. It is a major help, but it works best alongside other sources, and it is more effective in high-rainfall zones.'
  },
  {
    question: 'Can modular systems be added to an existing building?',
    answer:
      'Yes. Modular systems suit retrofits as well as new construction, subject to a site assessment.'
  }
]

const audiences = [
  {
    title: 'Homes and housing societies:',
    description: 'harvest roof water and rely less on tankers.',
    icon: '⌂'
  },
  {
    title: 'Schools, colleges and government buildings:',
    description:
      'institutions are central to the campaign, and every rooftop is a ready-made catchment.',
    icon: '▤'
  },
  {
    title: 'Industries and commercial campuses:',
    description:
      'large roofs and paved areas mean large catchments, and CSR-backed projects fit the 3Cs model.',
    icon: '▥'
  }
]

const modularFeatures = [
  {
    title: 'Fits tight urban plots.',
    description:
      'Modules can sit under parking areas and roads, so you keep your usable space.'
  },
  {
    title: 'Simpler installation,',
    description: 'without large civil works.'
  },
  {
    title: 'Grow with you.',
    description:
      'Add capacity as a society expands or a campus builds out in phases.'
  },
  {
    title: 'Easy to inspect and move.',
    description:
      'Access points make cleaning simple, and modules can be disassembled and reinstalled if a building is renovated.'
  },
  {
    title: 'For retrofits and new builds,',
    description: 'from one building to a large complex.'
  }
]

export default function CatchTheRainSection () {
  const data = {
    title: `Catch the Rain India | Rainwater Harvesting Guide | InRain`,
    desc: `Catch the Rain, Jal Jeevan Mission, Atal Jal and the National Water Mission explained,
plus how modular rainwater harvesting helps you act.`,
    keyword:
      'Catch the Rain, Jal Shakti Abhiyan Catch the Rain, Jal Sanchay Jan Bhagidari, Jal Jeevan Mission rainwater harvesting, Atal Bhujal Yojana, National Water Mission, modular rainwater harvesting system, rooftop rainwater harvesting, groundwater recharge, rainwater harvesting tank, source sustainability, rainwater harvesting for housing societies.',
    canonical: 'https://www.inrainwaterharvesting.com/blogs/catch-the-rain',
    ogTitle: `Catch the Rain India | Rainwater Harvesting Guide | InRain`,
    ogDescription: `Catch the Rain, Jal Jeevan Mission, Atal Jal and the National Water Mission explained,
plus how modular rainwater harvesting helps you act.`,
    ogUrl: 'https://www.inrainwaterharvesting.com/blogs/catch-the-rain',
    twittertitle: `Catch the Rain India | Rainwater Harvesting Guide | InRain`,
    twitterdescription: `Catch the Rain, Jal Jeevan Mission, Atal Jal and the National Water Mission explained,
plus how modular rainwater harvesting helps you act.`
  }
  return (
    <>
      <StaticMetatag data={data} />
      <Navbar />
      <main className='overflow-hidden bg-white text-slate-800'>
        {/* Hero */}
        <section className='relative isolate bg-slate-950'>
          <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(14,165,233,0.25),_transparent_48%)]' />
          <div className='absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:48px_48px]' />

          <div className='md:flex justify-center items-center'>
            <div className='mx-auto max-w-7xl px-5 py-16'>
              <div className='max-w-4xl'>
                <div className='mb-7 flex items-center gap-3'>
                  <span className='h-px w-10 bg-sky-400' />
                  <span className='text-xs font-bold uppercase tracking-[0.24em] text-sky-300'>
                    InRain · Water Conservation
                  </span>
                </div>

                <h1 className='text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-7xl'>
                  Catch the Rain
                </h1>
                <span className='mt-2 block text-sky-400'>
                  How India’s Water Missions and InRain Modular Rainwater
                  Harvesting Work Together
                </span>

                <div className='mt-12 grid max-w-3xl gap-4 border-t border-white/15 pt-8 sm:grid-cols-2'>
                  <div>
                    <p className='text-sm leading-7 text-slate-300'>
                      Picture the first big monsoon downpour of the year.
                      Streets turn into streams, drains gush, and within an hour
                      most of that free water has disappeared. Come April, the
                      same neighbourhood is waiting for a tanker.
                    </p>
                  </div>
                  <div className='border-l-2 border-sky-400 pl-5'>
                    <p className='text-lg font-semibold leading-8 text-white'>
                      “Catch the rain, where it falls, when it falls.”
                    </p>
                    <p className='mt-2 text-sm leading-7 text-slate-400'>
                      India has turned that simple idea into a national
                      campaign. Working alongside the Jal Jeevan Mission, Atal
                      Bhujal Yojana and the National Water Mission, it points
                      toward one larger goal: a water-secure India. Here is what
                      Catch the Rain offers, how these programmes fit together,
                      and how InRain’s modular rainwater harvesting turns the
                      idea into a working system on your roof.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='md:flex justify-center items-center m-5 pb-5 md:pb-0'>
              <Image
                src='/catch-the-rain.jpg'
                width={400}
                height={200}
                alt='Catch the Rain'
                className='object-cover rounded-2xl'
              />
            </div>
          </div>
        </section>

        {/* Catch the Rain introduction */}
        <section className='mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12'>
          <div className='grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20'>
            <div>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-600'>
                01 / The campaign
              </span>
              <h2 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl'>
                What is Catch the Rain?
              </h2>
              <div className='mt-6 h-1 w-16 rounded-full bg-sky-500' />
            </div>

            <div className='space-y-6 text-base leading-8 text-slate-600'>
              <p>
                Catch the Rain is the Ministry of Jal Shakti’s nationwide
                campaign for rainwater harvesting, groundwater recharge and
                water-body restoration, led under the National Water Mission (
                <a href={articleLinks.pib} target='_blank' rel='noreferrer'>
                  PIB
                </a>
                ). Its latest edition brings the community-led Jal Sanchay Jan
                Bhagidari drive together with the campaign, so a single movement
                carries both the message and the on-the-ground work.
              </p>
              <p>
                The task is practical: adopt rainwater harvesting in homes,
                societies and workplaces, install recharge pits and shafts,
                repair unused borewells, restore baolis and wells, and desilt
                ponds.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className='bg-slate-50 py-14'>
          <div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'>
            <div className='max-w-3xl'>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-600'>
                02 / The impact
              </span>
              <h2 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl'>
                Why Catch the Rain matters, and what it delivers
              </h2>
              <p className='mt-6 text-lg leading-8 text-slate-600'>
                India’s groundwater is under strain: 730 of 6,762 assessment
                units (10.8%) are classed as over-exploited. Catch the Rain is a
                practical answer, with benefits you can measure:
              </p>
            </div>

            <div className='mt-12 grid gap-5 lg:grid-cols-3'>
              {benefits.map((benefit, index) => (
                <article
                  key={benefit.title}
                  className='group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-slate-200/60'
                >
                  <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sm font-bold text-sky-700'>
                    0{index + 1}
                  </span>
                  <h3 className='mt-6 text-xl font-bold text-slate-900'>
                    {benefit.title}
                  </h3>
                  <p className='mt-4 text-sm leading-7 text-slate-600'>
                    {benefit.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Missions */}
        <section className='mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12'>
          <div className='grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20'>
            <div className='lg:sticky lg:top-10 lg:self-start'>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-600'>
                03 / National initiatives
              </span>
              <h2 className='mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl'>
                How the missions come together
              </h2>
              <p className='mt-6 text-base leading-8 text-slate-600'>
                Catch the Rain is one link in a longer chain. Each programme
                handles a different step, and together they serve one goal:
                long-term water security.
              </p>
            </div>

            <div>
              <div className='relative space-y-4 before:absolute before:bottom-8 before:left-[22px] before:top-8 before:w-px before:bg-slate-200'>
                {missions.map(mission => (
                  <article
                    key={mission.number}
                    className='relative flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-lg sm:p-7'
                  >
                    <span
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${mission.color}`}
                    >
                      {mission.number}
                    </span>
                    <div>
                      <h3 className='text-lg font-bold text-slate-900'>
                        {mission.title}
                      </h3>
                      <p className='mt-2 text-sm leading-7 text-slate-600'>
                        {mission.description}
                      </p>
                      {mission.link && (
                        <a
                          href={mission.link}
                          target='_blank'
                          rel='noreferrer'
                          className='mt-3 inline-flex text-xs font-semibold text-sky-700 underline underline-offset-4'
                        >
                          Read more
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              <p className='mt-8 rounded-2xl bg-slate-900 p-7 text-base leading-8 text-white'>
                Put together, rain is caught, groundwater is recharged and
                budgeted, taps get a dependable source, and conservation is
                guided nationally. What the picture still needs is catchments at
                the building level. That is where InRain comes in.
              </p>
            </div>
          </div>
        </section>

        {/* Distilled rainwater */}
        <section className='relative overflow-hidden bg-sky-950 py-14 text-white'>
          <div className='absolute -right-20 -top-24 h-80 w-80 rounded-full border border-sky-400/20' />
          <div className='absolute -right-8 -top-12 h-56 w-56 rounded-full border border-sky-400/20' />

          <div className='relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-12'>
            <div>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-300'>
                Every drop matters
              </span>
              <h2 className='mt-5 text-3xl font-bold tracking-tight sm:text-5xl'>
                Rain is nature’s own distilled water
              </h2>
            </div>

            <div className='space-y-6 text-base leading-8 text-sky-100/80'>
              <p>
                Rain is naturally distilled water. The sun lifts pure water from
                oceans and land, leaves the salts behind, and what falls is soft
                and low in minerals. It is also free. That makes every drop
                worth conserving, using and reusing, instead of sending it down
                a storm drain.
              </p>
              <p>
                Let’s be honest about its role, though. Rainwater harvesting is
                a major help in meeting water needs, but it is not a replacement
                for other sources. It works best alongside municipal supply,
                groundwater and recycled water. It is also more effective in
                high-rainfall zones, while in drier regions it plays a
                supporting role, which is why local design matters.
              </p>
            </div>
          </div>
        </section>

        {/* InRain modular system */}
        <section className='mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12'>
          <div className='max-w-3xl'>
            <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-600'>
              04 / Building-level action
            </span>
            <h2 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl'>
              Where InRain modular rainwater harvesting fits
            </h2>
            <p className='mt-6 text-base leading-8 text-slate-600'>
              Every one of these programmes ends up in the same place: a roof, a
              road, a campus, a village. InRain’s modular systems help buildings
              play their part by capturing rain, storing it, and sending the
              overflow back into the ground. Here is how that connects to the
              bigger picture:
            </p>
          </div>

          <div className='mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {[
              {
                title: 'Catch the Rain:',
                text: 'our modules deliver its first action, rainwater harvesting in homes, societies and workplaces, with recharge for the overflow.'
              },
              {
                title: 'Atal Jal:',
                text: 'knowing what your roof can yield is a building-level water budget.'
              },
              {
                title: 'Jal Jeevan Mission:',
                text: 'every harvested litre eases the pressure on the borewells and municipal sources that taps depend on.'
              },
              {
                title: 'National Water Mission:',
                text: 'harvested rain is a free, reusable resource that cuts wastage.'
              }
            ].map((item, index) => (
              <article
                key={item.title}
                className='rounded-2xl border border-slate-200 bg-white p-6'
              >
                <span className='text-xs font-bold text-sky-600'>
                  0{index + 1}
                </span>
                <p className='mt-5 text-sm leading-7 text-slate-600'>
                  <strong className='text-slate-900'>{item.title}</strong>{' '}
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className='mt-16 overflow-hidden rounded-3xl bg-slate-950'>
            <div className='grid lg:grid-cols-[0.85fr_1.15fr]'>
              <div className='relative flex min-h-72 flex-col justify-between overflow-hidden bg-sky-800 p-8 sm:p-10'>
                <div className='absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/20' />
                <div className='absolute -right-4 -top-4 h-40 w-40 rounded-full border border-white/20' />
                <span className='relative text-xs font-bold uppercase tracking-[0.2em] text-sky-100'>
                  Modular rainwater harvesting
                </span>
                <div className='relative'>
                  <p className='text-3xl font-bold leading-tight text-white sm:text-4xl'>
                    Built to fit. Designed to grow.
                  </p>
                  <a
                    href={articleLinks.modular}
                    target='_blank'
                    rel='noreferrer'
                    className='mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4'
                  >
                    Explore modular systems <span aria-hidden='true'>↗</span>
                  </a>
                </div>
              </div>

              <div className='p-8 sm:p-10'>
                <p className='text-sm leading-7 text-slate-300'>
                  Modular means pre-fabricated components assembled on site,
                  sized to your catchment and expanded later by adding modules.
                  In practice:
                </p>

                <div className='mt-7 grid gap-5 sm:grid-cols-2'>
                  {modularFeatures.map((feature, index) => (
                    <div key={feature.title} className='flex gap-3'>
                      <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-xs font-bold text-sky-300'>
                        {index + 1}
                      </span>
                      <p className='text-sm leading-7 text-slate-300'>
                        <strong className='text-white'>{feature.title}</strong>{' '}
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className='mt-8 border-l-4 border-sky-500 bg-sky-50 px-6 py-5 text-sm leading-7 text-slate-700'>
            InRain manufactures its systems in India and has executed more than
            4,000 rainwater harvesting units, including projects for CPWD, PWD
            and Smart Cities. Filtration is matched to how you plan to use the
            water.
          </p>
        </section>

        {/* Who can join */}
        <section className='bg-slate-50 py-14'>
          <div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'>
            <div className='max-w-2xl'>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-600'>
                05 / Get involved
              </span>
              <h2 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl'>
                Who can join the movement?
              </h2>
            </div>

            <div className='mt-10 grid gap-5 md:grid-cols-3'>
              {audiences.map((audience, index) => (
                <article
                  key={audience.title}
                  className='rounded-2xl border border-slate-200 bg-white p-7'
                >
                  <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-2xl text-sky-700'>
                    {audience.icon}
                  </span>
                  <p className='mt-6 text-base leading-8 text-slate-600'>
                    <strong className='text-slate-900'>{audience.title}</strong>{' '}
                    {audience.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className='mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12'>
          <div className='grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start'>
            <div>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-600'>
                06 / Get prepared
              </span>
              <h2 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl'>
                Start before the next monsoon
              </h2>
            </div>

            <div>
              <ol className='space-y-4'>
                {[
                  'Measure your roof and paved catchment.',
                  'Check local rainfall and your state or city rules.',
                  'Choose the right mix of storage and recharge.',
                  'Clean filters and tanks before the rains arrive.'
                ].map((step, index) => (
                  <li
                    key={step}
                    className='flex items-center gap-5 rounded-xl border border-slate-200 p-5'
                  >
                    <span className='text-2xl font-bold text-sky-600'>
                      0{index + 1}
                    </span>
                    <span className='text-sm font-medium leading-7 text-slate-700'>
                      {step}
                    </span>
                  </li>
                ))}
              </ol>

              <p className='mt-6 text-sm leading-7 text-slate-600'>
                Our{' '}
                <a
                  href={articleLinks.calculator}
                  target='_blank'
                  rel='noreferrer'
                  className='font-semibold text-sky-700 underline underline-offset-4'
                >
                  rainwater harvesting calculator
                </a>{' '}
                is a good first step.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className='bg-slate-50 py-14'>
          <div className='mx-auto max-w-4xl px-5 sm:px-8'>
            <div className='text-center'>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-sky-600'>
                Questions answered
              </span>
              <h2 className='mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl'>
                Frequently asked questions
              </h2>
            </div>

            <div className='mt-12 space-y-4'>
              {faqItems.map((faq, index) => (
                <details
                  key={faq.question}
                  className='group rounded-2xl border border-slate-200 bg-white p-6 open:border-sky-200 open:shadow-lg'
                >
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-5 text-base font-bold text-slate-900 marker:hidden'>
                    <span className='flex gap-4'>
                      <span className='text-sky-600'>0{index + 1}</span>
                      {faq.question}
                    </span>
                    <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-open:rotate-45'>
                      +
                    </span>
                  </summary>
                  <p className='mt-5 border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600'>
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className='relative overflow-hidden bg-slate-950 py-20 text-white lg:py-24'>
          <div className='absolute -right-24 -top-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl' />
          <div className='relative mx-auto max-w-5xl px-5 text-center sm:px-8'>
            <span className='text-xs font-bold uppercase tracking-[0.25em] text-sky-300'>
              InRain Rainwater Harvesting
            </span>
            <h2 className='mt-6 text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl'>
              Catch the rain with InRain
            </h2>
            <p className='mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-300'>
              Every drop counts, and every roof can count it. If you are
              planning rainwater harvesting for a home, society, campus or
              industrial site, talk to the InRain team about a site-specific
              plan.
            </p>
            <a
              href='/contact'
              target='_blank'
              rel='noreferrer'
              className='mt-9 inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-4 text-sm font-bold text-white transition hover:bg-sky-400'
            >
              Talk to the InRain team <span className='ml-3'>↗</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
