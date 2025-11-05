import {useState} from 'react'


export default function PersonalDetails({personalDetails , setPersonalDetails , firstName,  lastName,  address , contact , email , setFirstName , setLastName , setEmail , setContact, setAddress}){
    return (
    <>
	    {!personalDetails ? <div className='flex p-56 w-full h-[50px] bg-gray-100 flex-row justify-between items-center rounded-xl shadow-gray-900'>
		 <label htmlFor="" className='flex justify-center w-[250px]'>
		    Personal Details
		</label>
		<button className='relative right-10  w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm hover:cursor-pointer hover:bottom-1 transition-all duration-500'
			onClick = {setPersonalDetails}
		    >
		    Expand 
		</button> </div>: 
		    <div className='flex  w-full h-fit bg-gray-100 flex-col justify-start items-center rounded-xl shadow-gray-900'>
		    <div className='flex p-56 w-full h-[50px] bg-gray-100 flex-row justify-between items-center rounded-tr-xl rounded-tl-xl'>
		    <div className='w-[250px]'></div>
		    <button className='relative right-10  w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm hover:cursor-pointer hover:bottom-1 transition-all duration-500'
			    onClick = {setPersonalDetails}
		    > Close
		</button></div>
		    <form action="" className='p-[50px] w-full '>

			<div className='p-56 flex gap-4 flex-col w-full justify-start items-start'>
			    <div className='flex flex-row justify-start w-full gap-4'>
				<label htmlFor="" >First Name</label>
				<input type="text" className='rounded bg-white grow ' value={firstName}  onChange={setFirstName}/>
				<label htmlFor="">Last Name</label>
				<input type="text" className='rounded bg-white grow ' value={lastName}  onChange={setLastName}/>
			    </div>
			    <div className='flex flex-row justify-start w-full gap-4'>
				<label htmlFor="">Contact No.</label>
				<input type="number" className='rounded bg-white grow 'value={contact}  onChange={setContact}/>
				<label htmlFor="">Email</label>
				<input type="email" className='rounded bg-white grow 'value={email}  onChange={setEmail}/>
			    </div>
			    <div className='flex flex-row justify-start w-full gap-4'>
				<label htmlFor="">Address</label>
				<input type="text" className='rounded bg-white grow ' value={address} onChange={setAddress}/>
			    </div>
			</div>
		    </form>
		    </div>


		}
		
    </>
    )
}
