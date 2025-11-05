export default function Cv({firstName, lastName , contact , address , email , skillSet , qualification}){
    return(
    <div className='flex flex-row  w-full min-h-[500px] h-fit border'>
	    <aside className='flex flex-col justify-start bg-lime-500 text-gray-500 w-[250px] min-h-full font-bold gap-20'>
		<h1 className="flex w-full flex-row justify-center items-align text-lg">Personal Information</h1>
		<div>
		    <label htmlFor="">Name</label> : {firstName + ' ' + lastName }
		</div>
		<div>
		    <label htmlFor="">Contact</label> : {contact}
		</div>
		<div>
		    <label htmlFor="">email</label> : {email}
		</div>
		<div>
		    <label htmlFor="">address</label> : {address}
		</div>
	    </aside>
	    <section className='grow text-lime-500 bg-gray-500 font-bold flex flex-col'>
		<div>
		<h1 className="flex w-full flex-row justify-center items-align text-lg">Educational Qualification</h1>
		<div className='flex flex-row items-center justify-around w-full gap-4'>
		    <label htmlFor="" className='flex flex-row justify-center grow '>Qualification</label>
		    <label htmlFor="" className='flex flex-row justify-center  w-[25%]'>Date</label>
		</div>
		{qualification.map((item , index)=>{
		return(
		<div className="flex flex-row items-center justify-between w-full gap-4" key={index}> 
		    <input type="text"
		    className = 'flex flex-row grow  rounded bg-none justify-center'
		    value={item.qualificationType}
		    readOnly
		    />
		    <input type="number" 
		    className='flex flex-row  w-[25%] rounded bg-none justify-center'
		    value={item.qualificationDate}
		    readOnly
		    />
		</div>
		)
	    })}
		</div>
		<div>
		<h1 className="flex w-full flex-row justify-center items-align text-lg">Skill Set</h1>
		{skillSet.map((item , index)=>{
		return(
		<div className="flex flex-row items-center justify-between w-full gap-4" key={index}> 
		    <input type="text"
		    className = 'flex flex-row grow justify-center rounded bg-none'
		    value={item}
		    readOnly
		    />
		</div>
		)
	    })}
		</div>
	    </section>
    </div>
    )
}
