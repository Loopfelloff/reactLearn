import {useState} from 'react'
import PersonalDetails from './PersonalDetails'
import Skills from './Skills.jsx'
import EducationalQualification from './EducationalQualification'
import Cv from './Cv.jsx'

export default function Main()
{
    const [personalDetails , setPersonalDetails] = useState(false)
    const [firstName , setFirstName] = useState('')
    const [lastName , setLastName] = useState('')
    const [email , setEmail] = useState('')
    const [contact , setContact] = useState('')
    const [address , setAddress] = useState('') 
    const [educationalQualification, setEducationalQualification] = useState(false)
    const [qualification , setQualification] = useState([])
    const [skills , setSkills] = useState(false)
    const [skillSet , setSkillSet] = useState([])
    const [cv , setCV] = useState(false)
    return (

	<main className='flex flex-nowrap flex-col grow justify-center items-center'>
	    <div className='flex flex-nowrap flex-col justify-start gap-4 items-center  min-h-[500px] min-w-[700px] w-fit h-fit'>
	    {!cv ? 
		    <>
		<PersonalDetails personalDetails={personalDetails} setPersonalDetails={()=>setPersonalDetails(!personalDetails)}
		    firstName = {firstName}
		    lastName = {lastName}
		    email = {email}
		    contact = {contact}
		    address = {address}
		    setFirstName = {(e)=>setFirstName(e.target.value)}
		    setLastName = {(e)=>setLastName(e.target.value)}
		    setEmail = {(e)=>setEmail(e.target.value)}
		    setContact = {(e)=>setContact(e.target.value)}
		    setAddress ={(e)=>setAddress(e.target.value)} 
		/>
		<EducationalQualification
		    educationalQualification={educationalQualification}
		    setEducationalQualification={()=>setEducationalQualification(!educationalQualification)}
		    qualification={qualification}
		    setQualification={(arr)=>setQualification(arr)} 
		/>
		<Skills
		    skills = {skills}
		    setSkills={()=>{setSkills(!skills)}}
		    skillSet = {skillSet}
		    setSkillSet= {(arr)=>setSkillSet(arr)}

		/>
		    </>
	 :<Cv

		    firstName = {firstName}
		    lastName = {lastName}
		    email = {email}
		    contact = {contact}
		    address = {address}
		    qualification={qualification}
		    skillSet = {skillSet}
	/>
 }
		<button className='relative w-[100px] h-[30px] bg-lime-500 shadow-lime-900 rounded-sm hover:cursor-pointer hover:bottom-1 transition-all duration-500 self-center text-white' onClick={()=>{setCV(!cv)}}>
		    {!cv ? 'Save' : 'Edit'}
		</button>
	    </div>
	</main>
    )
}
