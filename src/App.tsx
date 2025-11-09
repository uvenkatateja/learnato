import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'
import { useHealthCheck, usePosts } from './hooks/useApi'
import './App.css'

function App() {
  const { data: healthData, isLoading: healthLoading } = useHealthCheck()
  const { data: posts, isLoading: postsLoading } = usePosts()

  return (
    <>
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem' }}>
        <h1>Discussion Forum</h1>
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </header>

      <main style={{ padding: '2rem' }}>
        <h2>Backend Status</h2>
        
        <div className="card">
          <h3>Health Check</h3>
          {healthLoading ? (
            <p>Loading...</p>
          ) : (
            <pre>{JSON.stringify(healthData, null, 2)}</pre>
          )}
        </div>

        <div className="card">
          <h3>Posts ({posts?.length || 0})</h3>
          {postsLoading ? (
            <p>Loading posts...</p>
          ) : (
            <pre>{JSON.stringify(posts, null, 2)}</pre>
          )}
        </div>
      </main>
    </>
  )
}

export default App
