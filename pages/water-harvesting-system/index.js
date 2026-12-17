import React from 'react'
import StaticMetatag from '@/components/Schema/StaticMetatag'
import StaticSchema from '@/components/Schema/StaticSchema'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import Certification from '@/components/Certification/Certification'
import Image from 'next/image'
import Link from 'next/link'

const Water_Harvesting_System = () => {
  const data = {
    title: 'Water Harvesting System | GeoTech Ecosystem',
    desc: 'Discover water harvesting systems for sustainable water collection, storage, and groundwater recharge. Reduce water scarcity, lower water bills, and support eco-friendly water conservation for residential, commercial, and industrial use.',
    keyword:
      'water harvesting system, rainwater harvesting system, water conservation system, rainwater collection system, sustainable water management, groundwater recharge system, rooftop rainwater harvesting, water storage tank, rainwater filtration system, eco-friendly water solution, urban water conservation, commercial water harvesting, industrial water harvesting, domestic water harvesting system, stormwater management system, water saving technology, groundwater replenishment, sustainable water conservation',
    canonical: 'https://www.inrainwaterharvesting.com/water-harvesting-system',
    ogTitle: 'Water Harvesting System | GeoTech Ecosystem',
    ogDescription:
      'Discover water harvesting systems for sustainable water collection, storage, and groundwater recharge. Reduce water scarcity, lower water bills, and support eco-friendly water conservation for residential, commercial, and industrial use.',
    ogUrl: 'https://www.inrainwaterharvesting.com/water-harvesting-system',
    twittertitle: 'Water Harvesting System | GeoTech Ecosystem',
    twitterdescription:
      'Discover water harvesting systems for sustainable water collection, storage, and groundwater recharge. Reduce water scarcity, lower water bills, and support eco-friendly water conservation for residential, commercial, and industrial use.'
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
              src='/service11.jpg'
              alt='Water Harvesting System'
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
                  Sustainable Water Solutions
                </span>

                <h1 className='text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg'>
                  Water Harvesting System
                </h1>
              </div>
            </div>
          </div>

          {/* CONTENT SECTION */}
          <div className='max-w-7xl mx-auto px-2 md:px-8 lg:px-5 -mt-12 relative z-10'>
            <div className='bg-white rounded-[36px] shadow-2xl border border-slate-200 p-2 md:p-10'>
              <div className='max-w-7xl'>
                <div className='grid lg:grid-cols-[1.4fr_0.8fr] gap-10'>
                  {/* LEFT CONTENT */}
                  <div className='space-y-4'>
                    {/* INTRO */}
                    <div className='bg-white border space-y-3 border-slate-200 rounded-[32px] p-6 md:p-10 shadow-lg'>
                      <p className='text-gray-700 text-[15px] md:text-md leading-7 text-justify'>
                        A{' '}
                        <Link
                          href={'/'}
                          className='font-semibold text-green-500 hover:text-sky-500'
                        >
                          water harvesting system
                        </Link>{' '}
                        is a simple way to collect, store, and manage water from
                        sources like rain and surface runoff. It helps reduce
                        water shortages, especially in cities and nearby areas
                        where the demand for water is growing. By collecting and
                        reusing water, these systems help save water and reduce
                        dependence on outside water sources.
                      </p>
                      <p className='text-gray-700 text-[15px] md:text-md leading-7 text-justify'>
                        The most common type of water harvesting system is
                        rainwater harvesting, where rainwater is collected from
                        rooftops, open areas, and paved surfaces. The system
                        usually includes a collection area, gutters or pipes,
                        filters, storage tanks, and a water distribution system.
                        Before storage, the collected rainwater passes through
                        filters that remove dust, leaves, and other dirt. The
                        filtered water is then stored for future use.
                      </p>
                      <p className='text-gray-700 text-[15px] md:text-md leading-7 text-justify'>
                        Modern systems use improved technology to collect and
                        filter water more effectively. Features like first-flush
                        devices, multi-layer filters, and automatic monitoring
                        systems help keep the collected water clean. Along with
                        storing water, many systems also help recharge
                        groundwater by sending extra water into recharge pits,
                        trenches, or borewells. This helps increase underground
                        water levels and maintain water availability for the
                        future.
                      </p>
                      <p className='text-gray-700 text-[15px] md:text-md leading-7 text-justify'>
                        The collected water can be used for many purposes, such
                        as gardening, cleaning, irrigation, toilet flushing, and
                        industrial work. With proper treatment, it can also be
                        used for drinking. This helps reduce dependence on
                        municipal water supplies and lowers water bills for
                        homes and businesses.
                      </p>
                      <p className='text-gray-700 text-[15px] md:text-md leading-7 text-justify'>
                        A water harvesting system offers benefits beyond saving
                        money. It helps manage excess rainwater, reduce urban
                        flooding, and prevent soil erosion. It also helps save
                        water, protect the environment, and maintain a natural
                        balance.
                      </p>
                      <p className='text-gray-700 text-[15px] md:text-md leading-7 text-justify'>
                        In conclusion, this system is a simple and eco-friendly
                        way to manage water. It helps maintain a steady water
                        supply and supports a better future for the next
                        generations.
                      </p>
                    </div>

                    {/* BEST CHOICE */}
                    <div className='bg-gradient-to-r from-sky-600 to-cyan-600 rounded-[32px] p-6 md:p-10 text-white shadow-2xl'>
                      <h2 className='text-2xl md:text-3xl font-bold mb-3'>
                        Best Choice for Water Harvesting System
                      </h2>

                      <p className='leading-7 text-slate-100 text-[16px] md:text-md'>
                        GeoTech Ecosystem is the best rainwater harvesting
                        supplier, providing top-quality products and services.
                        With extensive experience and expertise, we offer
                        customized solutions, durable tanks, efficient filters,
                        and reliable pumps. Trust GeoTech Ecosystem for all your
                        rainwater harvesting needs.
                      </p>
                    </div>
                  </div>

                  {/* RIGHT SIDE */}
                  <div className='lg:sticky lg:top-28 h-fit space-y-5'>
                    {/* IMAGE CARD */}
                    <div className='overflow-hidden rounded-[36px] shadow-2xl border border-slate-200 group bg-white'>
                      <Image
                        src='/water-harvesting-system.jpg'
                        alt='Water Harvesting System'
                        width={500}
                        height={500}
                        className='w-full h-full object-cover transition duration-700 group-hover:scale-105'
                      />
                    </div>

                    {/* INFO CARD */}
                    <div className='bg-gradient-to-br from-sky-50 to-cyan-50 border border-sky-100 rounded-[32px] p-7 shadow-lg'>
                      <span className='inline-flex px-4 py-2 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-4'>
                        Sustainable Water Management
                      </span>

                      <h3 className='text-2xl font-bold text-slate-900 mb-3'>
                        Water Harvesting Solutions
                      </h3>

                      <p className='text-gray-700 leading-7'>
                        Water Harvesting solution helps conserve water, reduce
                        groundwater dependency, and support eco-friendly urban
                        development.
                      </p>
                    </div>

                    {/* SMALL CTA CARD */}
                    <div className='bg-slate-900 text-white rounded-[32px] p-7 shadow-xl'>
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
          </div>
        </section>

        <Certification />
      </main>
      <Footer />
    </>
  )
}

export default Water_Harvesting_System
