import React from 'react'
import StaticMetatag from '@/components/Schema/StaticMetatag'
import StaticSchema from '@/components/Schema/StaticSchema'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import Certification from '@/components/Certification/Certification'
import Image from 'next/image'
import Link from 'next/link'

const Ground_Water_Recharge_System = () => {
  const data = {
    title: 'Ground Water Recharge System | GeoTech Ecosystem',
    desc: 'Learn about ground water recharge systems that help increase underground water levels through rainwater collection, filtration, and recharge structures. These systems help save water, reduce flooding, and support better ground water management.',
    keyword:
      'ground water recharge system, ground water recharge system, rainwater recharge system, ground water replenishment, water conservation system, aquifer recharge system, borewell recharge system, recharge pit system, rainwater harvesting recharge, underground water recharge, sustainable water management, modular recharge system, ground water restoration, recharge trench system, urban water conservation, eco-friendly water solution, water recharge technology, rainwater filtration system',
    canonical:
      'https://www.inrainwaterharvesting.com/ground-water-recharge-system',
    ogTitle: 'Ground Water Recharge System | GeoTech Ecosystem',
    ogDescription:
      'Learn about ground water recharge systems that help increase underground water levels through rainwater collection, filtration, and recharge structures. These systems help save water, reduce flooding, and support better ground water management.',
    ogUrl: 'https://www.inrainwaterharvesting.com/ground-water-recharge-system',
    twittertitle: 'Ground Water Recharge System | GeoTech Ecosystem',
    twitterdescription:
      'Learn about ground water recharge systems that help increase underground water levels through rainwater collection, filtration, and recharge structures. These systems help save water, reduce flooding, and support better ground water management.'
  }
  return (
    <>
      <StaticMetatag data={data} />
      <StaticSchema />
      <Navbar />
      <main>
        <section className='bg-gradient-to-b from-slate-50 to-white pb-20 overflow-hidden'>
          {/* HERO IMAGE */}
          <div className='relative h-[260px] md:h-[350px] overflow-hidden'>
            <Image
              src='/service2.jpg'
              alt='Rainwater Harvesting System'
              width={1300}
              height={500}
              priority
              className='w-full h-full object-cover'
            />

            {/* Overlay */}
            <div className='absolute inset-0 bg-black/45' />

            {/* Hero Content */}
            <div className='absolute inset-0 flex items-center justify-center px-4'>
              <div className='text-center max-w-4xl'>
                <span className='inline-flex items-center rounded-full bg-white/20 backdrop-blur-md text-white px-5 py-2 text-sm md:text-base font-semibold mb-1 border border-white/30'>
                  Environmental Solution
                </span>

                <h1 className='text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg'>
                  Ground Water Recharge System
                </h1>
              </div>
            </div>
          </div>

          {/* CONTENT SECTION */}
          <div className='max-w-7xl mx-auto px-2 md:px-8 lg:px-5 -mt-12 relative z-10'>
            <div className='bg-white rounded-[36px] shadow-2xl border border-slate-200 p-6 md:p-10 lg:p-14'>
              <div className='grid lg:grid-cols-[1.3fr_0.7fr] gap-10'>
                {/* LEFT CONTENT */}
                <div className='space-y-3 text-gray-600 text-base md:text-md leading-7 text-justify'>
                  <p>
                    A ground water recharge system helps increase underground
                    water levels by allowing rainwater or surface water to soak
                    into the ground. It helps maintain the natural water cycle,
                    especially in cities and industrial areas where excessive
                    use of ground water has caused water levels to drop.
                  </p>

                  <p>
                    The system collects rainwater from rooftops, roads, and open
                    areas and carries it through pipes to specially designed
                    recharge structures such as our rainwater harvesting pits.
                    Before the water enters the ground, it passes through our
                    filter then containing layers of sand, gravel, and charcoal.
                    The filter remove dirt, waste, and other impurities,
                    allowing cleaner water to soak into the soil.
                  </p>

                  <p>
                    Modern{' '}
                    <Link
                      className='font-semibold text-green-500 hover:text-sky-500'
                      href='/'
                    >
                      Ground Water Recharge System
                    </Link>{' '}
                    use different methods, such as modular recharge chambers,
                    borewell recharge systems, and injection wells. These
                    systems can handle large amounts of water while taking up
                    less space. Geotextile filters and silt traps are also used
                    to improve water filtration and prevent blockages. This
                    helps the system last longer and work more efficiently.
                  </p>

                  <p>
                    One of the main benefits of this system is the restoration
                    of depleted aquifers. It helps improve water availability
                    for domestic, agricultural, and industrial use. Furthermore,
                    it reduces surface runoff, prevents waterlogging, and
                    minimizes the risk of urban flooding during heavy rainfall.
                    Over time, it also improves ground water quality through
                    natural filtration.
                  </p>

                  <p>
                    This systems are affordable, eco-friendly, and easy to
                    maintain. Regular cleaning of filters and checking of
                    recharge structures help keep the system working properly.
                    These systems are widely used to save water and maintain
                    underground water levels.
                  </p>
                  <p>
                    In conclusion, a ground water recharge system is a smart and
                    responsible approach to managing water resources. By
                    implementing such systems, individuals and organizations can
                    contribute to water sustainability while reducing dependence
                    on external water supplies.
                  </p>
                </div>

                {/* RIGHT IMAGE */}
                <div className='lg:sticky lg:top-28 h-fit'>
                  <div className='overflow-hidden rounded-[32px] shadow-2xl border border-slate-200 group'>
                    <Image
                      src='/ground-water-recharge-system.jpg'
                      alt='Ground Water Recharge System'
                      width={500}
                      height={500}
                      className='w-full object-cover transition duration-500 group-hover:scale-105'
                    />
                  </div>

                  {/* Small Info Card */}
                  <div className='bg-sky-50 border border-sky-100 rounded-[28px] p-6 mt-6 shadow-md'>
                    <h3 className='text-xl font-bold text-sky-700 mb-3'>
                      Sustainable Water Management
                    </h3>

                    <p className='text-gray-600 leading-7'>
                      Ground Water Recharge System helps conserve water, reduce
                      ground water dependency, and support eco-friendly urban
                      development.
                    </p>
                  </div>

                  {/* SMALL CTA CARD */}
                  <div className='bg-slate-900 text-white rounded-[32px] p-7 shadow-xl mt-6'>
                    <h4 className='text-xl font-bold mb-3'>
                      Need Expert Consultation?
                    </h4>

                    <p className='text-slate-300 leading-7 mb-5'>
                      Get customized rainwater harvesting solutions designed
                      according to your project requirements.
                    </p>

                    <Link
                      href='/contact'
                      className='bg-sky-500 hover:bg-sky-600 transition px-6 py-3 rounded-xl font-semibold'
                    >
                      Get a Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Certification />
      </main>
      <Footer />
    </>
  )
}

export default Ground_Water_Recharge_System
