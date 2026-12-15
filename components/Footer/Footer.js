import Link from 'next/link'
import FacebookIcon from '@mui/icons-material/Facebook'
import YouTubeIcon from '@mui/icons-material/YouTube'
import InstagramIcon from '@mui/icons-material/Instagram'
import XIcon from '@mui/icons-material/X'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone'
import EmailIcon from '@mui/icons-material/Email'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import Call from '../Tracking/Call'
import Image from 'next/image'
import dynamic from 'next/dynamic'
const Clients = dynamic(() => import('../Clients/Clients'), {
  ssr: false
})
import { serviceData } from '../constant'
import PopUp from '../PopUp/Popup'

export default function Footer () {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'Business Network', href: '/business-network' }
  ]

  const socialLinks = [
    {
      icon: <FacebookIcon />,
      href: 'https://www.facebook.com/inrainconstructionofficial'
    },
    {
      icon: <YouTubeIcon />,
      href: 'https://www.youtube.com/@inrainharvesting'
    },
    {
      icon: <InstagramIcon />,
      href: 'https://www.instagram.com/inrainconstruction/'
    },
    {
      icon: <XIcon />,
      href: 'https://x.com/InrainC'
    },
    {
      icon: <LinkedInIcon />,
      href: 'https://www.linkedin.com/company/inrainconstruction/'
    }
  ]

  return (
    <div>
      <PopUp />
      <Clients />
      <div>
        <iframe
          title='GeoTech Ecosystem - Rainwater Harvesting System & Modular Rainwater Harvesting System in Delhi'
          width='100%'
          height='450'
          frameborder='0'
          scrolling='no'
          marginheight='0'
          marginwidth='0'
          id='gmap_canvas'
          src='https://maps.google.com/maps?width=800&amp;height=500&amp;hl=en&amp;q=InRain%20Construction%20Private%20Limited%20-%20Rainwater%20Harvesting%20System%20&amp;%20Modular%20Rainwater%20Harvesting%20System%20in%20Delhi%20New%20Delhi+(InRain%20Construction%20Pvt.%20Ltd.)&amp;t=k&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed'
        />
      </div>
      <footer className='bg-green-700 text-white'>
        {/* Main Footer */}
        <div className='max-w-7xl mx-auto px-6 md:px-10 py-7'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
            {/* Social Links */}
            <div>
              <div>
                <div className='flex items-center gap-3'>
                  <Link href={'/'} className='flex items-center justify-start'>
                    <Image
                      priority
                      src='/logo.svg'
                      alt='GeoTech Ecosystem Logo'
                      width={80}
                      height={80}
                    />
                  </Link>
                  <div>
                    <p className='text-lg font-bold text-blue-950'>
                      GeoTech Ecosystem
                    </p>
                    <span className='text-xs text-gray-100'>
                      BUILDING VALUE WITH VISION
                    </span>
                  </div>
                </div>
                <hr className='border-gray-100 my-2 mx-1' />
                <div>
                  <span className='text-[12px] font-semibold'>
                    A Unit of{' '}
                    <Link
                      href={'https://www.inrainconstruction.com/'}
                      target='_blank'
                      className='text-sky-200 hover:text-sky-500'
                    >
                      InRain Construction Pvt. Ltd.
                    </Link>
                  </span>
                </div>
              </div>
              <div className='md:mt-10 mt-5'>
                <h3 className='text-3xl font-bold mb-5'>Social Links</h3>
                <div className='flex gap-3 flex-wrap'>
                  {socialLinks.map((item, index) => (
                    <Link
                      target='_blank'
                      key={index}
                      href={item.href}
                      className='w-10 h-10 rounded-full bg-sky-200 text-black flex items-center justify-center text-lg hover:scale-110 hover:bg-white transition duration-300'
                    >
                      {item.icon}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h2 className='text-3xl font-bold mb-5'>Quick Links</h2>

              <ul className='space-y-2'>
                {quickLinks.map(link => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className='flex items-center gap-1 text-sm hover:text-sky-500 transition'
                    >
                      <ArrowForwardIosIcon sx={{ fontSize: 10 }} />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h2 className='text-3xl font-bold mb-5'>Services</h2>

              <ul className='space-y-2'>
                {serviceData.map(product => (
                  <li key={product.title}>
                    <Link
                      href={product.link}
                      className='flex items-center justify-start gap-1 text-xs hover:text-sky-200 transition'
                    >
                      <ArrowForwardIosIcon sx={{ fontSize: 10 }} />
                      <span>{product.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Office */}
            <div>
              <h2 className='text-3xl font-bold mb-5'>Our Office</h2>

              <div className='space-y-2'>
                {/* Corporate Office */}
                <div>
                  <div className='flex items-start gap-1'>
                    <LocationOnIcon />
                    <a
                      target='_blank'
                      href='https://maps.app.goo.gl/QSZoYkgd8GufagvC6'
                    >
                      <p className='font-medium text-base text-white hover:text-sky-200'>
                        Plot No 06, KH431, Chattarpur, New delhi 110074
                      </p>
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className='space-y-1'>
                  <a
                    onClick={Call}
                    href='tel:+919910220794'
                    className='flex items-center gap-3 text-sm hover:text-sky-400 transition'
                  >
                    <LocalPhoneIcon />
                    +91-9910220794
                  </a>
                  <a
                    onClick={Call}
                    href='tel:+919953070003'
                    className='flex items-center gap-3 text-sm hover:text-sky-400 transition'
                  >
                    <LocalPhoneIcon />
                    +91-9953070003
                  </a>
                </div>

                {/* Email */}
                <div className='space-y-1'>
                  <a
                    href='mailto:sales@inrainwaterharvesting.com'
                    className='flex items-center gap-1 text-sm hover:text-sky-200 transition break-all'
                  >
                    <EmailIcon />
                    sales@inrainwaterharvesting.com
                  </a>
                  <a
                    href='mailto:geotechecosystem@gmail.com'
                    className='flex items-center gap-1 text-sm hover:text-sky-200 transition break-all'
                  >
                    <EmailIcon />
                    geotechecosystem@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='bg-green-900 border-t border-white/20'>
          <div className='max-w-7xl mx-auto px-6 py-2 text-center'>
            <span className='text-xs'>
              © {new Date().getFullYear()} GeoTech Ecosystem - A Unit of InRain
              Construction Pvt Ltd. All Rights Reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
