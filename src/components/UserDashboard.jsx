import React from 'react'
import Sidebar from './Sidebar'
import { Search } from 'lucide-react'

function UserDashboard() {
    return (
        <div className='flex'>

            <Sidebar />

            <div className='grow'>

                <div className='bg-blue-100 h-screen shadow-lg'>
                    <p className='text-3xl font-semibold p-10'>Hi  there..</p>

                    <div className='flex justify-center'>

                        <input type='text ' className='rounded-lg  h-10 w-100 text-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500  border border-gray-3500 ' placeholder='Search here'></input><span className='p-2 cursor-pointer'><Search /></span>

                    </div>


                    <div className='mt-20 h-10 flex justify-center items-center'>
                        
                        
                        
                        
                        <p className='text-xl font-semibold text-yellow-700'>Unlock Videos with Premium</p>

                        


                    </div>


                </div>











            </div>










        </div>
    )
}

export default UserDashboard