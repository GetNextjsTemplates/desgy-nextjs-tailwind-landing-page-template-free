'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { footerlinks } from '@/app/types/footerlinks'

const Footer = () => {
  const [footerLinks, setFooterLinks] = useState<footerlinks[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setFooterLinks(data.FooterLinksData)
      } catch (error) {
        console.error('Error fetching services:', error)
      }
    }
    fetchData()
  }, [])

  // Modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState('')

  const openModal = async (type: 'privacy' | 'policy') => {
    try {
      const url = type === 'privacy' ? '/docs/privacy.txt' : '/docs/policy.txt'
      const res = await fetch(url)
      const text = await res.text()
      setModalContent(text)
      setModalOpen(true)
    } catch (err) {
      console.error('Error loading document:', err)
      setModalContent('Failed to load content.')
      setModalOpen(true)
    }
  }

  const closeModal = () => setModalOpen(false)

  return (
    <div className='bg-black' id='first-section'>
      <div className='container mx-auto max-w-2xl pt-48 pb-16 px-4 sm:px-6 lg:max-w-7xl lg:px-8'>
        <div className='grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 lg:grid-cols-12 xl:gap-x-8'>
          {/* COLUMN-1 */}
          <div className='col-span-4'>
            <h4 className='text-white text-3xl leading-9 mb-4 lg:mb-20'>
              Desgy Solutions
            </h4>
            <div className='flex items-center gap-4'>
              <div className='footer-icons'>
                <Link href='https://facebook.com'>
                  <Image
                    src={'/images/footer/vec.svg'}
                    alt='facebook'
                    width={15}
                    height={20}
                  />
                </Link>
              </div>
              <div className='footer-icons'>
                <Link href='https://twitter.com'>
                  <Image
                    src={'/images/footer/twitter.svg'}
                    alt='twitter'
                    width={25}
                    height={20}
                  />
                </Link>
              </div>
              <div className='footer-icons'>
                <Link href='https://instagram.com'>
                  <Image
                    src={'/images/footer/instagram.svg'}
                    alt='instagram'
                    width={25}
                    height={20}
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* COLUMN-2/3 */}
          {footerLinks.map((item, i) => (
            <div key={i} className='group relative col-span-2'>
              <p className='text-white text-xl font-extrabold mb-9'>
                {item.section}
              </p>
              <ul>
                {item.links.map((link, j) => (
                  <li key={j} className='mb-5'>
                    <Link
                      href={`${link.href}`}
                      className='text-white text-lg font-normal mb-6 space-links hover:text-white/60 hover:underline'
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* All Rights Reserved */}
      <div className='mx-auto max-w-2xl lg:max-w-7xl'>
        <div className='pt-5 pb-5 px-4 sm:px-6 lg:px-4 border-t border-white/30'>
          <div className='mt-4 grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 xl:gap-x-8'>
            <div>
              <p className='text-center md:text-start text-white text-lg'>
                @2025 - All Rights Reserved by{' '}
                <Link
                  href='https://getnextjstemplates.com/'
                  target='_blank'
                  className='hover:text-white/60 hover:underline'
                >
                  GetNextJsTemplates.com
                </Link>
              </p>
            </div>
            <div className='flex justify-center md:justify-end'>
              <button
                onClick={() => openModal('privacy')}
                className='text-base text-white pr-6 hover:text-white/60 hover:underline'
              >
                Privacy policy
              </button>
              <button
                onClick={() => openModal('policy')}
                className='text-base text-white pl-6 border-solid border-l border-footer hover:text-white/60 hover:underline'
              >
                Terms & conditions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className='fixed inset-0 flex items-center justify-center bg-black/50 z-50'>
          <div className='bg-white p-6 rounded-lg w-[90%] max-w-md max-h-[80vh] overflow-y-auto shadow-lg'>
            <h2 className='text-xl font-bold mb-4'>
              {modalContent.startsWith('Privacy') ? 'Privacy Policy' : 'Terms & Policy'}
            </h2>
            <pre className='whitespace-pre-wrap text-gray-800 mb-4'>{modalContent}</pre>
            <button
              onClick={closeModal}
              className='text-white bg-darkmode px-4 py-2 rounded hover:opacity-90 transition'
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Footer
