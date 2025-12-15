import React from 'react'
import Navbar from './Navbar'
import dancer from '../images/dancer.jpg'

function About() {
  return (
    <div>
<Navbar />
<div className='h-screen '>

    <div className='grid grid-cols-1 md:grid-cols-2 '>

        <div className='pt-20 px-10 '>
<h1 className='text-lime-800 text-5xl font-semibold '>About us</h1>

<p className='text-lg mt-8 bg-lime-200 p-10 rounded'>
    We focuses on building technical skill through movement elements, improving holistic well-being, and creating a supportive community environment.
    Dancing effectively reduces stress and anxiety by releasing feel-good endorphins and lowering cortisol levels.
    We did  difficult steps and performing for others builds self-esteem and public presentation skills.
</p>

<p className='text-lg mt-8 bg-lime-200 p-10 rounded mt-5'>

Our tainers are well experienced in Dancing. They are acheived more award in National level dance meet. 


</p>
        </div>

        <div className='p-6 '>

<img src={dancer} className='size-150'></img>

        </div>


    </div>

</div>

    </div>
  )
}

export default About