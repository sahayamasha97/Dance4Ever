import React from 'react'
import dance1 from '../images/bharatham.jpg'
import dance2 from '../images/ballet.jpg'
import dance3 from '../images/contemporary.jpg'
import dance4 from '../images/pop.jpg'
import dance5 from '../images/salsa.jpg'
import dance6 from '../images/kathak.jpg'
import banner from '../images/banner.jpg'
import Navbar from './Navbar'




function Homepage() {
    return (
        <>
<Navbar />
        <div >

    <div> 
       <img src={banner} alt="My Image" />
    </div>

</div>

            <div className='grid grid-cols-1 md:grid-cols-2 bg-lime-200 py-5 px-10'>

                <div className='flex justify-center items-center'>
                    <p className='text-6xl font-semibold'>Learn A Variety of Dance Styles</p>
                </div>

                <div className='pb-5'>
                    <p className='text-3xl font-semibold mt-10'>Reach Your Dance Goals</p>
                    <p className='text-3xl font-semibold mt-5'>With 1500+ online classes, programs, and more.</p>
                    <button className='mt-8 mb-10 px-5 py-3  bg-lime-700 text-white text-lg rounded'>Get Start!</button>

                </div>

            </div>

            <div className='bg-black p-10 rounded'>

                <p className='text-center text-shadow text-2xl text-white pb-8'>Dance is the purest expression of every emotion, earthly and spiritual.</p>

                <div className='grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3  bg-lime-200  py-5 '>




                    {/* baratham*/}

                    <div className='flex flex-col  items-center space-y-7 space-x-5 pt-10 pb-10 border mx-10 my-10 bg-black rounded'>
                        <div className='flex justify-center items-center'>
                            <img src={dance1} className='h-100 w-80 p-5 shadow-xl rounded-md'></img>
                        </div>

                        <div>
                            <p className=' text-white text-2xl font-semibold  '>Bharatanatyam</p>
                        </div>
                    </div>
                    {/* ballet */}

                    <div className='flex flex-col  items-center space-y-7 space-x-5 pt-10 pb-10 border mx-10 my-10 bg-black rounded'>
                        <div>
                            <img src={dance2} className='h-100 w-80 p-5 shadow-xl rounded-md'></img>
                        </div>

                        <div>
                            <p className=' text-white text-2xl font-semibold  '>Ballet</p>
                        </div>
                    </div>

                    {/* contemporary */}

                    <div className='flex flex-col  items-center space-y-7 space-x-5 pt-10 pb-10 border mx-10 my-10 bg-black rounded '>
                        <div>
                            <img src={dance3} className='h-100 w-80 p-5 shadow-xl rounded-md'></img>
                        </div>

                        <div>
                            <p className=' text-white text-2xl font-semibold  '>Contemporary </p>
                        </div>
                    </div>


                    {/* hip hop  */}

                    <div className='flex flex-col  items-center space-y-7 space-x-5 pt-10 pb-10 border mx-10 my-10 bg-black rounded '>
                        <div>
                            <img src={dance4} className='h-100 w-80 p-5 shadow-xl rounded-md'></img>
                        </div>

                        <div>
                            <p className=' text-white text-2xl font-semibold  '>Hip hop</p>
                        </div>
                    </div>


                    {/* salsa */}

                    <div className='flex flex-col  items-center space-y-7 space-x-5 pt-10 pb-10 border mx-10 my-10 bg-black rounded '>
                        <div>
                            <img src={dance5} className='h-100 w-80 p-5 shadow-xl rounded-md'></img>
                        </div>

                        <div>
                            <p className=' text-white text-2xl font-semibold  '>Salsa</p>
                        </div>
                    </div>


                    {/* kathak */}

                    <div className='flex flex-col  items-center space-y-7 space-x-5 pt-10 pb-10 border mx-10 my-10 bg-black rounded '>
                        <div>
                            <img src={dance6} className='h-100 w-80 p-5 shadow-xl rounded-md'></img>
                        </div>

                        <div>
                            <p className=' text-white text-2xl font-semibold  '>Kathak</p>
                        </div>
                    </div>

                </div>
            </div>


            {/* contact form */}
            <div className='bg-lime-200 p-10 '>
                <p className='text-4xl text-center font-semibold py-3'>Step-by-Step Learning For All Levels</p>
                <p className='text-2xl text-center font-semibold pb-8'>Whether you’re just starting out or you’ve got some training under your belt – we got you covered.</p>

                <div className='grid grid-col sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-5 pb-10'>

                    <div className='bg-black p-10  shadow-lg rounded border'>
                        <div className='flex justify-center items-center'>
                            <p className='text-2xl text-white font-semibold py-2 '>BRAND NEW</p>
                        </div>
                        <p className='text-lg py-2 text-white'>Got two left feet? Start with our 10-day intro program.</p>
                    </div>


                    <div className='bg-black p-10 shadow-lg rounded border'>
                        <div className='flex justify-center items-center'>
                            <p className='text-2xl  font-semibold py-2 text-white '>BEGINNER</p>
                        </div>
                        <p className='text-lg py-2 text-white'>Got the basics down? Level up with new moves and routines.</p>
                    </div>

                    <div className='bg-black p-10 shadow-lg rounded border'>
                        <div className='flex justify-center items-center'>
                            <p className='text-2xl font-semibold py-2 text-white'>INTERMEDIATE</p>
                        </div>
                        <p className='text-lg py-2 text-white'>Feel pretty confident? Learn more challenging skills and pieces.</p>
                    </div>

                    <div className='bg-black p-10 shadow-lg rounded border'>
                        <div className='flex justify-center items-center'>
                            <p className='text-2xl font-semibold py-2  text-white'>ADVANCED</p>
                        </div>
                        <p className='text-lg py-2 text-white'>Already killin’ it? Train with the top choreographers in the game.</p>
                    </div>
                </div>


            </div>

            <div className='p-10  p-4 bg-black grid grid-cols-1 md:grid-cols-2'>

                <div>

                    <div className='flex  justify-center items-center mt-10 p-5'>
<p className='text-4xl text-white text-semibold'>Dance4Ever tools make your online learning experience just like a class at a physical studio – but better.</p>

                    </div>

                     <div className='p-5'>
<p className='text-white text-3xl mt-8'>Join Dancers In 100+ Countries </p>
                    </div>

                    
                </div>

                <div className='pt-5'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/emfh4_TXKgc?si=ZifMKh-yPDtIHX4K" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>

            </div>




        </>
    )
}

export default Homepage