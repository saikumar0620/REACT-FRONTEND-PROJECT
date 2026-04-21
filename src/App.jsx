
import { Outlet } from 'react-router'
import AppHeader from './components/AppHeader'
import { useEffect } from 'react';

function App() {
  // useEffect(() => {
  //   console.log("mounted")
  // }, [])
  
  return (
     <div>
      <AppHeader/>
    <main className='h-[92vh] bg-red-500'>
      <Outlet/>
    </main>
    </div>
  )
}

export default App
