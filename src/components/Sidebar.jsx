import React, { useState } from 'react'
import { ListCollapse, UserRoundPen, History, CreditCard, Power, Home } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom';

function Sidebar() {

  const [activemenu, setActivemenu] = useState(true);

const navigate=useNavigate();
  const handleMenu = () => {

    setActivemenu(!activemenu);

  }

  const logout=()=>{
    navigate ("/");
  }
    const logouticon=()=>{
    navigate ("/");
  }

  return (
    <div className='h-screen'>

      <div className={`${activemenu ? 'w-18 bg-lime-200 h-screen md:w-65 ' : 'w-18 h-screen bg-lime-200'}`}>

        <div className='flex '>

          {
            activemenu ? <p className={`  ${activemenu ? 'py-10 px-5 font-semibold text-3xl hidden md:block' : 'bg-gray-200 text-gray-700 '}`}>Dance4Ever</p> : <></>
          }


          <span className=' cursor-pointer  px-4 py-12' onClick={handleMenu}><ListCollapse size={30} /> </span>
        </div >

        <table className='border-separate border-spacing-y-6 border-spacing-x-2'>

          <div >

            <tr>
              <td>
                {
                  activemenu ? <p  className={` ${activemenu ? ' px-8 font-semibold text-xl hidden md:block cursor-pointer' : 'bg-gray-200 text-gray-700 '}`}>Home</p> : <></>
                }
              </td>
              <td>
                <span className=' cursor-pointer  ' ><Home size={25} /> </span>
              </td>
            </tr>
            <tr>
              <td>
                {
                  activemenu ? <p  className={` ${activemenu ? ' px-8 font-semibold text-xl hidden md:block cursor-pointer' : 'bg-gray-200 text-gray-700 '}`}>Profile</p> : <></>
                }
              </td>
              <td>
                <span className=' cursor-pointer' ><UserRoundPen size={25} /> </span>
              </td>

            </tr>
            <tr>
              <td>
                {
                  activemenu ? <p  className={` ${activemenu ? ' px-8 font-semibold text-xl hidden md:block cursor-pointer' : 'bg-gray-200 text-gray-700 '}`}>History</p> : <></>
                }

              </td>
              <td>
                <span className=' cursor-pointer' ><History size={25} /> </span>
              </td>
            </tr>

            <tr>
              <td>
                {
                  activemenu ? <p   className={` ${activemenu ? ' px-8 font-semibold text-xl hidden md:block cursor-pointer' : 'bg-gray-200 text-gray-700 '}`}>Payment</p> : <></>
                }

              </td>

              <td>
                <span className=' cursor-pointer' ><CreditCard size={25} /> </span>
              </td>
            </tr>
            <tr>
              <td>
                {
                  activemenu ? <p  className={` ${activemenu ? ' px-8 font-semibold text-xl hidden md:block cursor-pointer' : 'bg-gray-200 text-gray-700 '}`}  onClick={logout} >Logout</p> : <></>
                }

              </td>

              <td>
                <span className=' cursor-pointer' onClick={logout}><Power size={25} /> </span>
              </td>
            </tr>

          </div>
        </table>


      </div>

    </div>
  )
}

export default Sidebar