import { use, useState } from 'react';
import sign from '../images/signup.jpg'
import background from '../images/download.jpg'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar'

const API = "http://localhost:5001/User";

function Signup() {

    const navigate=useNavigate();
    const [error, setError] = useState({});
    const [valid, setValid] = useState(true);
    const [newuser, setNewuser] = useState({
        userName: '',
        userEmail: '',
        userNumber: '',
        userPassword: '',
        userLevel: '',
        userLocation: '',
        userRole: 'user',
    });

    const handleChange = (e) => {
        const { name, value, selected } = e.target;
        setNewuser({ ...newuser, [name]: value });
        console.log(newuser);
    }



    const handleSubmit = (e) => {
        e.preventDefault();

        //error handling (signup)
        let isvalid = true;
        let validationError = {};

        if (newuser.userName === '' || newuser.userName === null) {
            isvalid = false;
            validationError.eName = "How can we call you?"
        }

        if (newuser.userEmail === '' || newuser.userEmail === null) {
            isvalid = false;
            validationError.eEmail = "Your Email is required"
        }

        if (newuser.userPassword === '' || newuser.userPassword === null) {
            isvalid = false;
            validationError.ePassword = "Password for Protect your account"
        }

        else if (newuser.userPassword.length < 6) {
            isvalid = false;
            validationError.ePassword = "6 characters must!"
        }


        if (newuser.userNumber === '' || newuser.userNumber === null) {
            isvalid = false;
            validationError.eContact = "How can we contact you?"
        }

        else if (newuser.userNumber.length < 9) {
            isvalid = false;
            validationError.eContact = "Enter valid number"
        }
        if (newuser.userLevel === '' || newuser.userLevel === null) {
            isvalid = false;
            validationError.eLevel = "Select your level"
        }

        if (newuser.userLevel === '' || newuser.userLevel === null) {
            isvalid = false;
            validationError.eLocation = "You are from?"
        }


        setError(validationError);
        setValid(isvalid)
        if (Object.keys(validationError).length === 0) {

            const newData = { ...newuser };
            axios.post(API, newData).then(result => {
                alert("registed Successfully")
                navigate("/my-account");
            })
        }








    }


    const divStyle = {
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',

    };




    return (
        <>
        <Navbar />
            <div className=' min-h-screen flex justify-center  bg-yellow-100' style={divStyle} >

                <div className='shadow-lg  rounded    w-250 mt-15  backdrop-blur-2xl mb-30 mx-10'>
                    <form onSubmit={handleSubmit}>
                        <p className='text-center text-shadow text-lime-200 text-3xl font-semibold py-8'>Step to Join with us</p>
                        <div className='grid grid-cols-1 md:grid-cols-2  '>

                            <div className='backdrop-blur-sm    '>

                                <table className='border-separate border-spacing-x-5  border-spacing-y-4 pl-5'>
                                    <tr>
                                        <td> <label className='text-2xl font-semibold   '>Name:</label></td>
                                        <td><input name='userName' value={newuser.userName} type='text' className='border p-2 rounded  font-semibold text-lg' placeholder='User' onChange={handleChange} ></input></td>
                                    </tr>
                                    {
                                        valid ? <></> : <p className='text-lg text-red-400 font-semibold'>{error.eName}</p>
                                    }



                                    <tr>
                                        <td> <label className='text-2xl font-semibold   '>Password:</label></td>
                                        <td><input name='userPassword' value={newuser.userPassword} type='text' className='border p-2 rounded  font-semibold text-lg' placeholder='Pass@123#!' onChange={handleChange} ></input></td>
                                    </tr>

                                    {
                                        valid ? <></> : <p className='text-lg text-red-400 font-semibold'>{error.ePassword}</p>
                                    }

                                    <tr>
                                        <td><label className='text-2xl font-semibold   '>Level</label></td>
                                        <td>
                                            <select name='userLevel' value={newuser.userLevel} className='border p-2 rounded w-59  font-semibold text-lg  backdrop-blur-md ' onChange={handleChange} >
                                                <option>Select your level</option>
                                                <option>Bignner</option>
                                                <option>Average</option>
                                                <option>Professional</option>
                                            </select>
                                        </td>
                                    </tr>
                                    {
                                        valid ? <></> : <p className='text-lg text-red-400 font-semibold'>{error.eLevel}</p>
                                    }

                                </table>

                            </div>

                            <div className=' '>
                                <table className='border-separate border-spacing-x-6  border-spacing-y-4   '>

                                    <tr>
                                        <td> <label className='text-2xl font-semibold   '>Email:</label></td>
                                        <td><input name='userEmail' value={newuser.userEmail} type='text' className='border p-2 rounded  font-semibold text-lg' placeholder='user@gmail.com' onChange={handleChange} ></input></td>
                                    </tr>
                                    {
                                        valid ? <></> : <p className='text-lg text-red-400 font-semibold'>{error.eEmail}</p>
                                    }

                                    <tr>
                                        <td> <label className='text-2xl font-semibold   '>Number:</label></td>
                                        <td><input name='userNumber' value={newuser.userNumber} type='text' className='border p-2 rounded  font-semibold text-lg' placeholder='91+' onChange={handleChange}  ></input></td>
                                    </tr>

                                    {
                                        valid ? <></> : <p className='text-lg text-red-400 font-semibold'>{error.eContact}</p>
                                    }

                                    <tr>
                                        <td> <label className='text-2xl font-semibold   '>Location:</label></td>
                                        <td><input name='userLocation' value={newuser.userLocation} type='text' className='border p-2 rounded  font-semibold text-lg' placeholder='City' onChange={handleChange}  ></input></td>
                                    </tr>

                                    {
                                        valid ? <></> : <p className='text-lg text-red-400 font-semibold'>{error.eLocation}</p>
                                    }

                                </table>
                            </div>
                        </div>
                        <div className='flex justify-center items-center mt-10'>
                            <button className='border border-black py-4 mb-5 px-8 rounded bg-lime-200 font-semibold text-2xl hover:bg-lime-700 cursor-pointer hover:text-lime-200' type='submit'>Signup</button>
                        </div>

                    </form>

                </div>



            </div>


        </>
    )
}

export default Signup