import {useState} from 'react'


export default function EducationalQualification({educationalQualification , setEducationalQualification , qualification , setQualification}){
    const fillUp = ( // try not using this as state if possible btw.
	<>
	    {qualification.map((item , index)=>{
		return(
		<div className="flex flex-row items-center justify-between w-full gap-4" key={index}> 
		    <input type="text"
		    className = 'flex flex-row grow  rounded bg-white  '
		    value={item.qualificationType}
		    onChange={(e)=>{
				qualification[index].qualificationType = e.target.value
				setQualification([...qualification])
			    }
			    } 
		    />
		    <input type="number" 
		    className='flex flex-row  w-[25%] rounded bg-white '
		    value={item.qualificationDate}
		    onChange={(e)=>{
				qualification[index].qualificationDate = e.target.value
				setQualification([...qualification])
			    }
			    }
		    />
		</div>
		)
	    })}
	</>
    )
    return (
    <>
	    {!educationalQualification ?  <div className='flex p-56 w-full h-[50px] bg-gray-100 flex-row justify-between items-center rounded-xl shadow-gray-900'>
		<label htmlFor="" className='flex justify-center w-[250px]'>
		     Educational Qualification
		</label>
		<button className='relative right-10  w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm hover:cursor-pointer hover:bottom-1 transition-all duration-500'
		onClick={setEducationalQualification}>
		    Expand
		</button>
	    </div> : 

		<div className='flex relative w-full h-fit bg-gray-100 flex-col justify-start items-center rounded-xl shadow-gray-900 gap-4'>
		<div className='flex p-56 w-full h-[50px] bg-gray-100 flex-row justify-between items-center rounded-tr-xl rounded-tl-xl'>
		<div className='w-[250px]'></div>
		<button className='relative right-10  w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm hover:cursor-pointer hover:bottom-1 transition-all duration-500'
			onClick = {setEducationalQualification}
		> Close
	    </button>
		</div>
			<div className='flex flex-row items-center justify-between w-full gap-4'>
			    <label htmlFor="" className='flex flex-row justify-center grow '>Qualification</label>
			    <label htmlFor="" className='flex flex-row justify-center  w-[25%]'>Date</label>
			</div>
		    {fillUp}
		<button className='relative w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm self-end'
		onClick={()=>{setQualification([...qualification , {qualificationType : '' , qualificationDate: ''}]) 
			}}> Add</button>
		</div>
	    }
	    
    </>
    )
}
