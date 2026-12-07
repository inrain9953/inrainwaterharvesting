import Head from 'next/head'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import Image from 'next/image'

export const BlogsPage = () => {
  return (
    <>
      <Head>
        <title>Rainwater Harvesting Blogs | InRain Construction</title>

        <meta
          name='description'
          content='Read expert blogs on rainwater harvesting, groundwater recharge, water conservation, industrial water management and sustainable water solutions.'
        />

        <link rel='canonical' href='https://inrainwaterharvesting.com/blogs' />
      </Head>
      <Navbar />
      <div className='min-h-screen bg-gradient-to-b from-slate-50 to-white'>
        {/* Hero Section */}
        <div className='bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-10'>
          <div className='max-w-6xl mx-auto px-4'>
            <h1 className='text-4xl font-bold mb-2'>InRain Blogs</h1>
            <p className='text-lg text-blue-100 max-w-2xl'>
              Discover insights on rainwater harvesting, water conservation, and
              sustainable solutions
            </p>
          </div>
        </div>

        <div className='bg-gray-50 py-10'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            {/* Blog Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
              {/* Blog 1 Card */}
              <article className='group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2'>
                {/* Image */}
                <div className='relative overflow-hidden'>
                  <Link href='/blogs/how-modular-rainwater-harvesting-is-revolutionizing-industrial-water-management'>
                    <Image
                      width={600}
                      height={400}
                      src='/new-generation-of-rainwater-harvesting.jpg'
                      alt='Modular Rainwater Harvesting'
                      className='w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110'
                    />
                  </Link>

                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent'></div>

                  <span className='absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full'>
                    Water Management
                  </span>
                </div>

                {/* Content */}
                <div className='p-6'>
                  <div className='flex items-center gap-3 text-xs text-gray-500 mb-4'>
                    <span>📅 June 2026</span>
                    <span>•</span>
                    <span>5 Min Read</span>
                  </div>

                  <Link href='/blogs/how-modular-rainwater-harvesting-is-revolutionizing-industrial-water-management'>
                    <h2 className='text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300'>
                      How Modular Rainwater Harvesting is Revolutionizing
                      Industrial Water Management
                    </h2>
                  </Link>

                  <p className='text-gray-600 leading-relaxed text-sm line-clamp-3 mb-3'>
                    Discover how innovative modular rainwater harvesting systems
                    are helping industries reduce water costs, recharge
                    groundwater, and achieve sustainability goals while ensuring
                    long-term water security.
                  </p>

                  <Link
                    href='/blogs/how-modular-rainwater-harvesting-is-revolutionizing-industrial-water-management'
                    className='inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors'
                  >
                    Read Full Article
                    <svg
                      className='w-4 h-4 transition-transform group-hover:translate-x-1'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M9 5l7 7-7 7'
                      />
                    </svg>
                  </Link>
                </div>
              </article>

              {/* Blog 2 Card */}
              <article className='group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2'>
                {/* Image */}
                <div className='relative overflow-hidden'>
                  <Link href='/blogs/top-10-rainwater-harvesting-companies-in-india'>
                    <Image
                      width={600}
                      height={400}
                      src='/top-10-rainwater-harvesting-companies.jpeg'
                      alt='Top 10 Rainwater Harvesting Companies in India'
                      className='w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110'
                    />
                  </Link>

                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent'></div>

                  <span className='absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full'>
                    Water Management
                  </span>
                </div>

                {/* Content */}
                <div className='p-6'>
                  <div className='flex items-center gap-3 text-xs text-gray-500 mb-4'>
                    <span>📅 August 2026</span>
                    <span>•</span>
                    <span>10 Min Read</span>
                  </div>

                  <Link href='/blogs/top-10-rainwater-harvesting-companies-in-india'>
                    <h2 className='text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300'>
                      #1 in the Top 10 Rainwater Harvesting Companies in India
                    </h2>
                  </Link>

                  <p className='text-gray-600 leading-relaxed text-sm line-clamp-3 mb-3'>
                    Here is our list of the Top 10 Rainwater Harvesting
                    Companies in India, with a particular focus on working in
                    rainwater management and related solutions.
                  </p>

                  <Link
                    href='/blogs/top-10-rainwater-harvesting-companies-in-india'
                    className='inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors'
                  >
                    Read Full Article
                    <svg
                      className='w-4 h-4 transition-transform group-hover:translate-x-1'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M9 5l7 7-7 7'
                      />
                    </svg>
                  </Link>
                </div>
              </article>

              {/* Blog 3 Card */}
              <article className='group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2'>
                {/* Image */}
                <div className='relative overflow-hidden'>
                  <Link href='/blogs/water-logging-issue-in-gurgaon'>
                    <Image
                      width={600}
                      height={400}
                      src='/water-logging.jpg'
                      alt='Water logging in Gurgaon'
                      className='w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110'
                    />
                  </Link>

                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent'></div>

                  <span className='absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full'>
                    Water Management
                  </span>
                </div>

                {/* Content */}
                <div className='p-6'>
                  <div className='flex items-center gap-3 text-xs text-gray-500 mb-4'>
                    <span>📅 August 2026</span>
                    <span>•</span>
                    <span>12 Min Read</span>
                  </div>

                  <Link href='/blogs/water-logging-issue-in-gurgaon'>
                    <h2 className='text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300'>
                      Gurugram's Waterlogging Crisis: Rainwater Harvesting
                      Solutions
                    </h2>
                  </Link>

                  <p className='text-gray-600 leading-relaxed text-sm line-clamp-3 mb-3'>
                    Every monsoon, Gurugram faces a problem that has become
                    increasingly familiar to its residents, businesses and
                    commuters: roads filled with water, long traffic jams,
                    stranded vehicles and disrupted daily life.
                  </p>

                  <Link
                    href='/blogs/water-logging-issue-in-gurgaon'
                    className='inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors'
                  >
                    Read Full Article
                    <svg
                      className='w-4 h-4 transition-transform group-hover:translate-x-1'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M9 5l7 7-7 7'
                      />
                    </svg>
                  </Link>
                </div>
              </article>

              {/* Blog 4 Card */}
              <article className='group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2'>
                {/* Image */}
                <div className='relative overflow-hidden'>
                  <Link href='/blogs/catch-the-rain'>
                    <Image
                      width={600}
                      height={400}
                      src='/catch-the-rain.jpg'
                      alt='Catch the Rain'
                      className='w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110'
                    />
                  </Link>

                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent'></div>

                  <span className='absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full'>
                    Water Conservation
                  </span>
                </div>

                {/* Content */}
                <div className='p-6'>
                  <div className='flex items-center gap-3 text-xs text-gray-500 mb-4'>
                    <span>📅 December 2026</span>
                    <span>•</span>
                    <span>20 Min Read</span>
                  </div>

                  <Link href='/blogs/catch-the-rain'>
                    <h2 className='text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300'>
                      Catch the Rain
                    </h2>
                  </Link>

                  <p className='text-gray-600 leading-relaxed text-sm line-clamp-3 mb-3'>
                    Picture the first big monsoon downpour of the year. Streets
                    turn into streams, drains gush, and within an hour most of
                    that free water has disappeared. Come April, the same
                    neighbourhood is waiting for a tanker.
                  </p>

                  <Link
                    href='/blogs/catch-the-rain'
                    className='inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors'
                  >
                    Read Full Article
                    <svg
                      className='w-4 h-4 transition-transform group-hover:translate-x-1'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M9 5l7 7-7 7'
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default BlogsPage
