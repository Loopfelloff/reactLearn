import {useState} from 'react'


export default function Skills({skills , setSkills , skillSet , setSkillSet}){

    const fillUp = ( // try not using this as state if possible btw.
	<>
	    {skillSet.map((item , index)=>{
		return(
		<div className="flex flex-row items-center justify-between w-full gap-4" key={index}> 
		    <input type="text"
		    className = 'flex flex-row grow  rounded bg-white  '
		    value={item}
		    onChange={(e)=>{
				skillSet[index] = e.target.value
				setSkillSet([...skillSet])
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
	    {!skills ?  <div className='flex p-56 w-full h-[50px] bg-gray-100 flex-row justify-between items-center rounded-xl shadow-gray-900'>
		<label htmlFor="" className='flex justify-center w-[250px]'>
		    Skills
		</label>
		<button className='relative right-10  w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm hover:cursor-pointer hover:bottom-1 transition-all duration-500'
		onClick={setSkills}>
		    Expand
		</button>
	    </div> : 

		<div className='flex relative w-full h-fit bg-gray-100 flex-col justify-start items-center rounded-xl shadow-gray-900 gap-4'>
		<div className='flex p-56 w-full h-[50px] bg-gray-100 flex-row justify-between items-center rounded-tr-xl rounded-tl-xl'>
		<div className='w-[250px]'></div>
		<button className='relative right-10  w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm hover:cursor-pointer hover:bottom-1 transition-all duration-500'
			onClick = {setSkills}
		> Close
	    </button>
		</div>
			<div className='flex flex-row items-center justify-between w-full gap-4'>
			    <label htmlFor="" className='flex flex-row justify-center grow '>Skill Set</label>
			</div>
		    {fillUp}
		<button className='relative w-[100px] h-[30px] bg-gray-200 shadow-gray-900 rounded-sm self-end'
		onClick={()=>{setSkillSet([...skillSet , '' ]) 
			}}> Add</button>
		</div>
	    }
	    
    </>
    )

}
