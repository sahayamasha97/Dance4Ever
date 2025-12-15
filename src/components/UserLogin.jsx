
import { useState } from 'react';
import login from '../images/login.jpg'
import Navbar from './Navbar'
import axios from 'axios'
import { Navigate, useNavigate } from 'react-router-dom';



function UserLogin() {

    const API = "http://localhost:5001/User";
    const navigate = useNavigate();

    const [logindata, setLogindata] = useState({

        loginEmail: '',
        loginPassword: ''


    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLogindata({ ...logindata, [name]: value });
    }

    const [errors, setErrors] = useState({});
    const [valid, setValid] = useState(true);

    const handleSubmit = (e) => {

        e.preventDefault();

        let isvalid = true;
        let validationErrors = {};

        if (logindata.loginEmail === "" || logindata.loginEmail === "null") {
            isvalid = false;
            validationErrors.errEmail = "Email Address is required"
        }

        if (logindata.loginPassword === "" || logindata.loginPassword === "null") {

            isvalid = false;
            validationErrors.errPassword = "Password is required"
        }

        axios.get(API)
            .then(res => {
                res.data.find(user => {
                    if (user.userEmail === logindata.loginEmail) {
                        if (user.userPassword === logindata.loginPassword) {
                            if (user.userRole === "admin") {
                                navigate("/Admin");
                                alert("Login Sucessfully");
                            }
                            else {
                                navigate("/my-account");
                                alert("Login Sucessfully");
                            }
                        }
                        else {
                            isvalid = false;

                            validationErrors.errPassword = "Wrong Password";
                        }
                    }
                    else if (logindata.loginEmail !== "") {

                        isvalid = false;
                        validationErrors.errEmail = "Wrong Email address";
                    }
                })
                setErrors(validationErrors);
                setValid(isvalid);
            }).catch(err => {
                console.log(err);
            })


    }


    return (

        <>
            <Navbar />
            {/* login */}

            <div className='h-screen flex justify-center  items-center '>

                <div className='grid grid-cols-1 md:grid-cols-2 mb-25'>

                    <div>

                        <img src={login}></img>

                    </div>

                    <div className='b  flex justify-center items-center'>

                        <form onSubmit={handleSubmit} className='bg-lime-200 p-13 rounded-lg mb-30 mt-10'>

                            <p className='text-3xl pb-5 font-semibold text-center'>Login</p>

                            <table className='border-separate border-spacing-x-5 border-spacing-y-3'>

                                <thead>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><lable className="text-lg font-semibold" >Email Address:</lable></td>
                                        <td><input type='text' name='loginEmail' value={logindata.loginEmail} className='border border-2 rounded p-2' onChange={handleChange}></input></td>
                                    </tr>

                                    {
                                        valid ? <></> : <p className='text-sm text-red-700'>{errors.errEmail}</p>
                                    }
                                    <tr>
                                        <td><lable className="text-lg font-semibold" >Password:</lable></td>
                                        <td><input type='text' name='loginPassword' value={logindata.loginPassword} className='border border-2 rounded p-2' onChange={handleChange}></input></td>
                                    </tr>
                                    {
                                        valid ? <></> : <p className='text-sm text-red-700'>{errors.errPassword}</p>
                                    }
                                    <tr>
                                        <td></td>
                                        <td><button className='text-xl text-white text-center px-4 py-2 rounded cursor-pointer hover:bg-gray-900 bg-black ' type='submit'>Login</button></td>
                                    </tr>

                                </tbody>

                            </table>

                        </form>


                    </div>





                </div>




            </div>


        </>
    )
}


export default UserLogin