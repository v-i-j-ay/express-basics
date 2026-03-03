const Employee=require('../models/Employee')

const createEmployee=async(req,res) => {
       try{
        const{name,email,phone,city}=req.body

        const employee=new Employee({
            name,
            email,
            phone,
            city
        })
        await employee.save()
        res.status(201).json(employee)
       }
       catch(error){
        console.log("there ias an error",error);
        res.status(500).json({message:'server error'})
       }
}

const getEmployee=async(req,res)=>{
    try{
        const employee= await Employee.find();
        res.status(200).json(employee);

    }
    catch(error){
        console.log("there ias an error",error);
        res.status(500).json({message:'server error'})
       }
}

const updateemployee=async(req,res)=>{
    try{
        const {name,email,phone,city}=req.body;

        const myemployee=await Employee.findByIdAndUpdate(
            req.params.id, {name,email,phone,city}

        )
        if(!myemployee){
            return res.status(404).json({message:"employee not found"})
        }
        res.status(200).json(myemployee)
    }
    catch(error){
        console.error('there is a error:',error);
        res.status(500).json({message:"server error"})
    }
}

const deleteemployee=async(req,res)=>{
    try{
        const {name,email,phone,city}=req.body;

        const myemployee=await Employee.findByIdAndDelete(req.params.id)
        res.status(200).json(myemployee)
    }
    catch(error){
        console.error('there is a error:',error);
        res.status(500).json({message:"server error"})
    }
}

module.exports={createEmployee,getEmployee,updateemployee,deleteemployee}