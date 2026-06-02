import React from 'react'

const Outlet = () => {
  return (
    <div className='bg-[#9b9191] h-screen w-full flex overflow-hidden'>
        <div className='w-72 flex-none p-4 bg-[#1a162d]'>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1  text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2 className='text-xl'>I love you soo</h2></div>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1 text-xl text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2>Those eyes</h2></div>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1 text-xl text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2>I wanna be yours</h2></div>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1 text-xl text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2>Do i wanna know</h2></div>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1 text-xl text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2>Ennavale Ennavale</h2></div>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1 text-xl text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2>Theethiriyai</h2></div>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1 text-xl text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2>Vanna nilave</h2></div>
          <div className='bg-[#272527] flex justify-center pb-1.5 pt-1.5 mb-1 text-xl text-[#e0dbdb] rounded-sm hover:bg-[#333]'><h2>Thinking out loud</h2></div>
          
        </div>
        <div className='w-full bg-[#263779]'>
          <div className=' flex gap-2 mb-2'>
          <button className='bg-white text-black px-4 py-1.5 mt-2 ml-2 rounded-full font-medium text-sm flo-btn'>All</button>
          <button className='bg-[#2a2a2a] text-white px-4 py-1.5 mt-2 rounded-full font-medium text-sm flo-btn'>Music</button>
          <button className='bg-[#2a2a2a] text-white px-4 py-1.5 mt-2 rounded-full font-medium text-sm flo-btn'>Podcast</button>
          </div>

        <div className='h-[80%] play-list overflow-y-auto no-scrollbar '>
          
           
          <div className='mt-0 p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'>
             
             
               <div class="mini-container ">
                <img src="img\here.jpeg" alt="Icon" class="mini-img" />
                <span class="mini-title">Here with me</span>
                <a href="https://example.com" class="mini-btn">▶</a>
               </div>

               <div class="mini-container">
                <img src="img\thoseEyes.jpeg" alt="Icon" class="mini-img" />
                <span class="mini-title">Those eyes</span>
                <a href="https://example.com" class="mini-btn">▶</a>
               </div>

               <div class="mini-container">
                <img src="img\theEnd.jpeg" alt="Icon" class="mini-img" />
                <span class="mini-title">The end</span>
                <a href="https://example.com" class="mini-btn">▶</a>
               </div>

               <div class="mini-container">
                <img src="img\ithink.jpg" alt="Icon" class="mini-img" />
                <span class="mini-title">I think they call this love</span>
                <a href="https://example.com" class="mini-btn">▶</a>
               </div>

               <div class="mini-container">
                <img src="img\loveLife.jpeg" alt="Icon" class="mini-img" />
                <span class="mini-title">Love life-</span>
                <a href="https://example.com" class="mini-btn">▶</a>
               </div>

               <div class="mini-container">
                <img src="img\goldenHour.png" alt="Icon" class="mini-img" />
                <span class="mini-title">goldenHour</span>
                <a href="https://example.com" class="mini-btn">▶</a>
               </div>
               <div class="mini-container">
                <img src="img\perfect.jpg" alt="Icon" class="mini-img" />
                <span class="mini-title">perfect</span>
                <a href="https://example.com" class="mini-btn">▶</a>
               </div>
           
            </div>

            <div className=''>
             <h1 className='ml-2 tit text-xl font-bold text-[#e0e0a8]'>Daily mix</h1>

             <div className='flex flex-row overflow-x-auto gap-4 w-full max-w-full no-scrollbar'>
                <div className='flex flex-col shrink-0 w-40'>
                  <img src="img\ilaya.jpg" alt="Icon" className='w-full aspect-square object-cover rounded-md' />
                  <h4>Ilayaraja hits</h4>
                </div>
                <div className='flex flex-col shrink-0 w-40'>
                  <img src="img\arr.jpeg" alt="Icon" className='w-full aspect-square object-cover rounded-md' />
                  <h4>AR Rahman vibes</h4>
                </div>
                <div className='flex flex-col shrink-0 w-40'>
                  <img src="img\ani.jpeg" alt="Icon" className='w-full aspect-square object-cover rounded-md'/>
                  <h4>Aniruth Rocks</h4>
                </div>
                <div className='flex flex-col shrink-0 w-40'>
                  <img src="img\eds.jpeg" alt="Icon" className='w-full aspect-square object-cover rounded-md'/>
                  <h4>Eds sheeran Pop</h4>
                </div>
                <div className='flex flex-col shrink-0 w-40'>
                  <img src="img\ani.jpeg" alt="Icon" className='w-full aspect-square object-cover rounded-md'/>
                  <h4>Aniruth Melo</h4>
                </div>
                <div className='flex flex-col shrink-0 w-40'>
                  <img src="img\here.jpeg" alt="Icon" className='w-full aspect-square object-cover rounded-md'/>
                  <h4>D4VD</h4>
                </div>
                <div className='flex flex-col shrink-0 w-40'>
                  <img src="img\here.jpeg" alt="Icon" className='w-full aspect-square object-cover rounded-md'/>
                  <h4>D4VD</h4>
                </div>
                
                
                
                
                
              </div>
            </div>

            <div className='mt-4'>
            <h1 className='tit text-xl font-bold text-[#e0e0a8] ml-2'>Mostly listened</h1>
            <div className='flex flex-row overflow-x-auto gap-4 w-full no-scrollbar'>
              
                <img src="img\thoseEyes.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\loveLife.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\theEnd.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\here.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\theEnd.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\here.jpeg" alt="Icon" class="playlist-img" />
            </div>
            </div>

            <div className='mt-4'>
             <h1 className='ml-2  tit text-xl font-bold text-[#e0e0a8]'>Recently Liked</h1>
             <div className='flex flex-row overflow-x-auto gap-4 w-full no-scrollbar'>
                <img src="img\ilaya.jpg" alt="Icon" class="playlist-img" />
                <img src="img\arr.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\ani.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\eds.jpeg" alt="Icon" class="playlist-img" />
                <img src="img\ani.jpeg" alt="Icon" class="playlist-img" />
              </div>
            </div>
        </div>
          
        </div>
        
        <div className='w-70 flex-none bg-black'>
          <h1 className=''>Right</h1>
        </div>
    
    </div>
  )
}

export default Outlet