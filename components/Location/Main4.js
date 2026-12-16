import React from 'react'
import Image from 'next/image'

const Main4 = ({ location, slug }) => {
  return (
    <section className='py-10 bg-gradient-to-b from-slate-50 to-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-4 md:px-8 lg:px-10'>
        {/* TOP SECTION */}
        <div className='md:flex md:justify-center items-center gap-14'>
          {/* LEFT IMAGE SECTION */}
          <div className='relative'>
            <div className='flex md:flex-col items-center gap-5'>
              <div className='overflow-hidden w-62.5 rounded-[28px] shadow-xl group'>
                <Image
                  src='/Module/pic1.jpg'
                  alt='Module Image'
                  width={250}
                  height={250}
                  className='w-full object-cover transition duration-500 group-hover:scale-105'
                />
              </div>

              <div className='overflow-hidden w-62.5 rounded-[28px] shadow-xl group'>
                <Image
                  src='/Module/pic2.jpg'
                  alt='Module Image'
                  width={250}
                  height={250}
                  className='w-full object-cover transition duration-500 group-hover:scale-105'
                />
              </div>
            </div>

            {/* Decorative background blur */}
            <div className='hidden lg:block absolute -z-10 top-20 -left-12 w-48 h-48 bg-sky-100 rounded-full blur-3xl opacity-40' />
          </div>

          {/* RIGHT CONTENT */}
          <div className='mt-10 md:mt-0'>
            <span className='inline-flex items-center rounded-full bg-sky-100 text-sky-700 px-4 py-2 text-sm font-semibold mb-2'>
              GeoTech
            </span>

            <h2 className='text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-2'>
              Water Conservation & Management Company
            </h2>

            <span className='block text-lg md:text-2xl italic text-green-700 font-medium mb-4'>
              “Water is life, and conservation is the future.”
            </span>

            <div className='space-y-5 text-gray-600 text-base md:text-md leading-7 text-justify'>
              <p>
                About 70% of the Earth's surface is covered with water, but only
                a small amount is suitable for drinking and daily use. Rapid
                urbanization and development have also led to a decrease in
                groundwater levels. Climate change and global warming have made
                the situation even more difficult. This makes water conservation
                and proper water management very important. These practices help
                meet the growing demand for water due to increasing industrial
                activities and population.
              </p>

              <p>
                At GeoTech Ecosystem, we provide water conservation & management
                techniques leveraging modern technology. Conservation methods
                and solutions offered by GeoTech Ecosystem are not only
                environment friendly but economical as well.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM FEATURES SECTION */}
        <div className='mt-10'>
          <div className='grid md:grid-cols-2 gap-5'>
            <div className='bg-white rounded-[28px] shadow-md border border-slate-200 p-6 hover:shadow-xl transition duration-300'>
              <h3 className='font-bold text-xl text-sky-700 mb-3'>
                The Technology We Offer
              </h3>

              <p className='text-gray-600 leading-7 text-justify'>
                At GeoTech Ecosystem, we provide modular rainwater harvesting
                systems in {location} using German technology. These systems
                help reduce installation costs and last longer. They also save
                space, making them a suitable choice for urban areas where space
                is limited.
              </p>
            </div>

            <div className='bg-white rounded-[28px] shadow-md border border-slate-200 p-6 hover:shadow-xl transition duration-300'>
              <h3 className='font-bold text-xl text-sky-700 mb-3'>
                The Quality We Offer
              </h3>

              <p className='text-gray-600 leading-7 text-justify'>
                We provide quality products that go through strict quality
                checks. Our in-house manufacturing process helps us maintain
                product quality, while our quality control system ensures that
                every product meets the required standards.
              </p>
            </div>

            <div className='bg-white rounded-[28px] shadow-md border border-slate-200 p-6 hover:shadow-xl transition duration-300'>
              <h3 className='font-bold text-xl text-sky-700 mb-3'>
                Water Conservation Vision
              </h3>

              <p className='text-gray-600 leading-7 text-justify'>
                At GeoTech Ecosystem, we believe that water conservation and
                proper water management are important for the future of urban
                development. As a modular rainwater harvesting system service
                provider, we are happy to do our part in protecting the
                environment by helping people adopt better water-saving
                practices. We are also proud to support the Make in India
                initiative, as all our system parts are manufactured in India.
              </p>
            </div>

            <div className='bg-white rounded-[28px] shadow-md border border-slate-200 p-6 hover:shadow-xl transition duration-300'>
              <h3 className='font-bold text-xl text-sky-700 mb-3'>
                Sustainable Development
              </h3>

              <p className='text-gray-600 leading-7 text-justify'>
                At GeoTech Ecosystem, we help organizations, housing societies,
                and individuals include water conservation and management in
                their development plans. Our goal is to encourage water-saving
                practices and support the long-term use of water resources.
              </p>
            </div>

            <div className='bg-white rounded-[28px] shadow-md border border-slate-200 p-6 hover:shadow-xl transition duration-300 md:col-span-2'>
              <h3 className='font-bold text-xl text-sky-700 mb-3'>
                Commitment to Sustainability
              </h3>

              <p className='text-gray-600 leading-7 text-justify'>
                As a rainwater harvesting company, we are committed to
                protecting the environment and promoting sustainable practices.
                We understand the importance of saving water and reducing
                dependence on regular water sources. Our rainwater harvesting
                systems help clients manage water better, reduce their impact on
                the environment, and support a sustainable future.
              </p>
            </div>

            <div className='bg-white rounded-[28px] shadow-md border border-slate-200 p-6 hover:shadow-xl transition duration-300 md:col-span-2'>
              <h3 className='font-bold text-xl text-sky-700 mb-3'>
                Client Satisfaction
              </h3>

              <p className='text-gray-600 leading-7 text-justify'>
                Our success depends on our clients' satisfaction, and we always
                try to meet their expectations in every project. We believe in
                clear communication, honest project management, and completing
                work on time to make the process smooth for our clients. Our
                focus on quality, reliability, and customer satisfaction has
                helped us build a good reputation in the industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Main4
