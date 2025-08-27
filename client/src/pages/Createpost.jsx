import { useState } from "react";
import Header from "../components/Header";
import {Box,Typography,styled,TextField,Button} from '@mui/material';
import Dropdown from "../components/Dropdown";
import { savepost } from "../services/api";
import { useNavigate } from "react-router-dom";
import { routhpath } from "../routes/route";
const Component = styled(Box)({
    padding:'80px 200px',
    background: '#F5F5F5'
})

const Container = styled(Box)({
    display:'flex',
    background:'#FFFFFF',
    borderRadius:20,
    justifyContent:'space-between',
    alignItems:'center',
    padding:'0 70px',
    '& > p':{
        fontSize:35,
        fontWeight:700,
        opacity:'.7'
    }
})

const FormWrapper = styled(Box)({
    display:'flex',
    flexDirection:'column',
    marginTop:20,
    padding : 20,
    background:'#FFFFFF',
    borderRadius:20,
    '& > *':{
        marginTop : '20px !important'
    }
    
})
    const defaultObj = {
        profile:"",
        type:"",
        description:"",
        experience:"",
        technology:[],
        salary:""
    }

    const options = {
        type:["Remote","Offline"],
        experience:["0-2 years","3-5 years","5-8 years","8 and more years"],
        technology:["java","Javascript","angular","React","Node.js","Docker","Aws","Html","CSS","Spring boot","c","pyhton"],
        salary :["Rs 0-30000","Rs 30000-500000","Rs 500000-800000","Rs 800000-1300000"],
    }
    const Createpost = () =>{

    const [data,setData]=useState(defaultObj);
    const navigate=useNavigate();

    const image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH3zkKYlIHjjoQrE4e-a5xiJIaK0reWlcDhewsx8rjV87d8M82"

    const handleChange=(e)=>{
        setData({...data,[e.target.name]:e.target.value});
    }

    const saveJob= async () =>{
       await savepost(data);
       navigate(routhpath.posts);

    }

    return (
        <>
        <Header />
        <Component>
            <Container>
                <Typography>create a job post</Typography>
               <img src={image} alt = "create" />
            </Container>
            <FormWrapper>
               <TextField
               placeholder="Job Title" 
               name = "profile"
               onChange={handleChange}
               />
               <Dropdown
               label="Job Type"
               id="JOb-type-label"
               value={data.type}
               handleChange={handleChange }
               name="type"
               options = {options.type}
                />
               <TextField 
               placeholder="Job description"
               name="description"
               onChange={handleChange}
               />
               <Dropdown 
               label="experience"
               id="JOb-eperoence-label"
               value={data.experience}
               handleChange={handleChange }
            //    name="type"
               options = {options.experience}
               name ="experience"
               />
               <Dropdown
               label="Technology"
               id="JOb-technology-label"
               value={data.technology}
               //handleChange={handleChange }
               handleChange={(e) =>
               setData({ ...data, technology: e.target.value }) // array set hoga
  }
            //    name="type"
               options={options.technology}
               name="technology"
               multiple
                />
               <Dropdown
               label="salary"
               id="JOb-salary-label"
               value={data.salary}
               handleChange={handleChange }
            //    name="type"
               options={options.salary}
               name="salary"
                />
               <Button onClick={()=>saveJob()} variant="contained">Save Job</Button>
            </FormWrapper>
        </Component>
        </>
    )
}

export default Createpost;