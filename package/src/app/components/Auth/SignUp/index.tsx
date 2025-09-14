'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import SocialSignUp from '../SocialSignUp'
import Logo from '@/app/components/Layout/Header/Logo'
import { useState } from 'react'
import Loader from '@/app/components/Common/Loader'

const SignUp = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: any) => {
    e.preventDefault()

    setLoading(true)
    const data = new FormData(e.currentTarget)
    const value = Object.fromEntries(data.entries())
    const finalData = { ...value }

    fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(finalData),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success('Successfully registered')
        setLoading(false)
        router.push('/signin')
      })
      .catch((err) => {
        toast.error(err.message)
        setLoading(false)
      })
  }

  // State για modal
  const [modalOpen, setModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState('')

  // Συνάρτηση για άνοιγμα modal
  const openModal = async (type: 'privacy' | 'policy') => {
  try {
    let url = '';
    if (type === 'privacy') url = '/docs/privacy.txt';
    else if(type === 'policy') url = 'docs/policy.txt';

    const res = await fetch(url);
    const text = await res.text();
    setModalContent(text);
    setModalOpen(true);
  } catch (err) {
    console.error('Error loading document:', err);
    setModalContent('Failed to load content.');
    setModalOpen(true);
  }
}


  // Συνάρτηση για κλείσιμο modal
  const closeModal = () => setModalOpen(false)

  return (
    <>
      <div className='mb-10 text-center mx-auto inline-block max-w-[160px]'>
        <Logo />
      </div>

      <SocialSignUp />

      <span className="z-1 relative my-8 block text-center before:content-[''] before:absolute before:h-px before:w-40% before:bg-dark_border/60 before:left-0 before:top-3 after:content-[''] after:absolute after:h-px after:w-40% after:bg-dark_border/60 after:top-3 after:right-0">
        <span className='text-body-secondary relative z-10 inline-block px-3 text-base text-darkmode'>
          OR
        </span>
      </span>

      <form onSubmit={handleSubmit}>
        <div className='mb-[22px]'>
          <input
            type='text'
            placeholder='Name'
            name='name'
            required
            className='w-full rounded-md border border-dark_border/60 border-solid bg-transparent px-5 py-3 text-base text-dark outline-hidden transition duration-300 ease-in-out transform hover:scale-105 focus:scale-105 border-darkmode placeholder:text-darkmode focus:border-darkmode focus-visible:shadow-md dark:focus:border-darkmode'
          />
        </div>
        <div className='mb-[22px]'>
          <input
            type='email'
            placeholder='Email'
            name='email'
            required
            className='w-full rounded-md border border-dark_border/60 border-solid bg-transparent px-5 py-3 text-base text-dark outline-hidden transition duration-300 ease-in-out transform hover:scale-105 focus:scale-105 border-darkmode placeholder:text-darkmode focus:border-darkmode focus-visible:shadow-md dark:focus:border-darkmode'
          />
        </div>
        <div className='mb-[22px]'>
          <input
            type='password'
            placeholder='Password'
            name='password'
            required
            className='w-full rounded-md border border-dark_border/60 border-solid bg-transparent px-5 py-3 text-base text-dark outline-hidden transition duration-300 ease-in-out transform hover:scale-105 focus:scale-105 border-darkmode placeholder:text-darkmode focus:border-darkmode focus-visible:shadow-md dark:focus:border-darkmode'
          />
        </div>
        <div className='mb-9'>
          <button
            type='submit'
            className="flex w-full items-center text-18 font-medium justify-center rounded-md bg-darkmode px-5 py-3 text-white border border-darkmode 
                       transition transform duration-300 ease-in-out
                       hover:bg-transparent hover:text-darkmode
                       hover:scale-105 hover:shadow-lg">
            Sign Up {loading && <Loader />} 
          </button>
        </div>
      </form>

      <p className='text-body-secondary mb-4 text-black text-base'>
        By creating an account you are agree with our{' '}
        <button onClick={() => openModal('privacy')} className='text-primary hover:underline'>
          Privacy
        </button>{' '}
        and{' '}
        <button onClick={() => openModal('policy')} className='text-primary hover:underline'>
          Policy
        </button>
      </p>

      <p className='text-body-secondary text-black text-base'>
        Already have an account?
        <Link href='/' className='pl-2 text-primary hover:underline'>
          Sign In
        </Link>
      </p>

      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded-lg w-[90%] max-w-md max-h-[80vh] overflow-y-auto shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              {modalContent.startsWith('Privacy') ? 'Privacy Policy' : 'Terms & Policy'}
            </h2>
            <pre className="whitespace-pre-wrap text-gray-800 mb-4">{modalContent}</pre>
            <button onClick={closeModal} className="text-white bg-darkmode px-4 py-2 rounded hover:opacity-90 transition">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default SignUp
