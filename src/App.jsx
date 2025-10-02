import React from 'react'

const App = () => {
  return (
    <>
    
    
    <main className='h-screen w-full '>


      {/* navbar */}
      <div className='w-full fixed justify-between items-center flex h-20 px-10 '>
          <div className='flex gap-4 font-medium'>
            <a href="">Home</a>
            <a href="">Shop</a>
            <a href="">Feedback</a>
          </div>
          <div>
            <span className='text-4xl'>
                BEIGES
            </span>
          </div>
          <div className='flex gap-4 font-medium'>
          <a href="">About</a>
            <a href="">News</a>
            <a href="">Cart</a>
          </div>
      </div>


      {/* main content */}
      <div className='w-full h-full relative flex flex-col '>
          <div className=' w-full h-[60%] flex items-center '>
              <span className='text-[25vw] text-[#0f0f0f]'>
                Sweaters
              </span>
          </div>

          <div className=' w-full h-[40%] flex flex-col justify-between px-10'>
              <div className='space-y-5'>
                  <div className='flex flex-col'>
                    <span className='text-xl font-bold'>Experices</span>
                    <div className='text-sm  flex flex-col'>
                    <span>Lorem, ipsum dolor.</span>
                    <span>Lorem, ipsum dolor.</span>
                    <span>Lorem, ipsum dolor.</span>
                    </div>
                  </div>
                  <div className='flex flex-col gap-1'>
                    <span className='text-xl font-bold'>Experices</span>
                    <span>Lorem, ipsum dolor.</span>
                  </div>
              </div>

              {/* bottom bar */}
              <div className='w-full h-20 flex justify-between items-center'>
                  <div className='text-2xl italic font-bold'>
                    New Collections
                  </div>

                  <div>
                    <a href="" className='underline text-2xl'>
                      Shop the look 
                    </a>
                  </div>
              </div>
          </div>



        <div className='w-[50%]  h-[70%] translate-x-[80%] translate-y-[40%] flex  absolute z-30 inset-0'>
            <img src="https://images.unsplash.com/photo-1758633370468-686fba5ead85?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D" className='w-[200px] absolute h-[200px] object-cover top-[40%]' alt="" />
            <img src="https://plus.unsplash.com/premium_photo-1758726037408-7c140e1c3613?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMXx8fGVufDB8fHx8fA%3D%3D" className='w-[200px] absolute h-[200px] object-cover z-30 left-[150px] bottom-0' alt="" />
            <img src="https://images.unsplash.com/photo-1758754169722-620d36fcb76b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2Nnx8fGVufDB8fHx8fA%3D%3D" className='w-[250px] absolute h-[350px] object-cover z-30  right-50 top-30' alt="" />

        </div>

      </div>

    </main>
    
    
    
    </>
  )
}

export default App