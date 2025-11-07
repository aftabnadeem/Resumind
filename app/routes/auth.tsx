import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router';
import { usePuterStore } from '~/lib/puter';

export const meta = () => {
    return [
        { title: "Resumind | Auth" },
        { name: "description", content: "Smart feedback for your dream job!" },
    ];
}


const auth = () => {
    const { isLoading, auth } = usePuterStore();
    const location = useLocation();
    const next = location.search.split("next=")[1];
    const navigate = useNavigate();

    useEffect(() => {
        if (auth.isAuthenticated) navigate(next || "/");

    }, [auth.isAuthenticated, next]);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex items-center justify-center">
        <div className='gradient-border shadow-lg'> 
            <section className='flex flex-col rounded-2xl p-10 gap-8 bg-white'>
                <div className='flex flex-col items-center gap-2 text-center'>
                    <h1>Welcome</h1>
                    <h2>Sign in to continue your job journey</h2>
                </div>

                <div>
                    {isLoading ? (
                        <button className='auth-button animate-pulse'>
                            Signing you in...
                        </button>
                    ):
                    (
                    <>
                        {auth.isAuthenticated ? (
                            <button className='auth-button' onClick={auth.signOut}>
                                <p>Sign out</p>
                            </button>
                        ):
                        (
                            <button className='auth-button' onClick={auth.signIn}>
                                <p>Sign in</p>
                            </button>
                        )}
                    </>
                    )
                    }
                </div>

            </section>

        </div>
    </main>
  )
}

export default auth
