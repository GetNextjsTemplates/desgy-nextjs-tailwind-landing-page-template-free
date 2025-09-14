'use client'
import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'
import SocialSignIn from '../SocialSignIn'
import Logo from '@/app/components/Layout/Header/Logo'
import Loader from '@/app/components/Common/Loader'

const Signin = () => {
  const router = useRouter()

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    checkboxToggle: false,
  })
  const [loading, setLoading] = useState(false)

  const loginUser = (e: any) => {
    e.preventDefault()

    setLoading(true)
    signIn('credentials', { ...loginData, redirect: false })
      .then((callback) => {
        if (callback?.error) {
          toast.error(callback?.error)
          console.log(callback?.error)
          setLoading(false)
          return
        }

        if (callback?.ok && !callback?.error) {
          toast.success('Login successful')
          setLoading(false)
          router.push('/')
        }
      })
      .catch((err) => {
        setLoading(false)
        console.log(err.message)
        toast.error(err.message)
      })
  }

  return (
    <>
      <div className='mb-10 text-center mx-auto inline-block max-w-[160px]'>
        <Logo />
      </div>

      <SocialSignIn />

      <span className="z-1 relative my-8 block text-center before:content-[''] before:absolute before:h-px before:w-40% before:bg-dark_border/60 before:left-0 before:top-3 after:content-[''] after:absolute after:h-px after:w-40% after:bg-dark_border/60 after:top-3 after:right-0">
        <span className='text-body-secondary relative z-10 inline-block px-3 text-base text-darkmode'>
          OR
        </span>
      </span>

      <form onSubmit={(e) => e.preventDefault()}>
        <div className='mb-[22px]'>
          <input
            type='email'
            placeholder='Email'
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
            className='w-full rounded-md border border-dark_border/60 border-solid bg-transparent px-5 py-3 border-darkmode text-base text-dark outline-hidden transition duration-300 ease-in-out transform hover:scale-105 focus:scale-105 focus-visible:shadow-md placeholder:text-darkmode focus:border-darkmode dark:focus:border-darkmode text-darkmode'
          />
        </div>
        <div className='mb-[22px]'>
          <input
            type='password'
            placeholder='Password'
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
            className='w-full rounded-md border border-dark_border/60 border-solid bg-transparent px-5 py-3 border-darkmode text-base text-dark outline-hidden transition duration-300 ease-in-out transform hover:scale-105 focus:scale-105 focus-visible:shadow-md placeholder:text-darkmode focus:border-darkmode dark:focus:border-darkmode text-darkmode'
          />
        </div>
        <div className='mb-9'>
          <button
            onClick={loginUser}
            type='submit'
            className='bg-darkmode w-full py-3 rounded-lg text-18 font-medium border text-white border-darkmode 
                       transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg
                       hover:text-darkmode hover:bg-transparent'>
            Sign In {loading && <Loader />}
          </button>
        </div>
      </form>

      <Link
        href='/forgot-password'
        className='mb-2 inline-block text-base text-dark hover:text-primary text-black dark:hover:text-primary'>
        Forgot Password?
      </Link>
      <p className='text-body-secondary text-black text-base'>
        Not a member yet?{' '}
        <Link href='/' className='text-primary hover:underline'>
          Sign Up
        </Link>
      </p>
    </>
  )
}

export default Signin
