import  { useEffect } from 'react'


const Homepage = () => {
    useEffect(() => {
    return()=>{console.log("page-mounted")}
  },[])
  return (
    <div>
      <h1 >homepage</h1>
      <div className="max-w-4xl text-center">
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
        The Future of Your <span className="text-blue-600">Workflow</span> Starts Here.
        </h1>
        </div>
    </div>
  )
}

export default Homepage