import { NextResponse } from "next/server";
import Info from "../../../Schema/infoModel";
export async function PUT(req,id ){
  try{
    const { ID } = id;
    // console.log(id);
        const {
    title, 
    email, 
    phoneNumber, 
    yearsofExperience, 
    contactMessageUpper, 
    contactMessageLower, 
    Progress, 
    Education, 
    Experience, 
    CurrentFocus, 
    ExperiencePortion, 
    image, 
    video
  } = req.body;

   const updateData = await Info.findById(ID);
   
 console.log(updateData);


    if(title) updateData.title = title;
    if(email) updateData.email = email;
    if(phoneNumber) updateData.phoneNumber = phoneNumber;
    if(yearsofExperience) updateData.yearsofExperience = yearsofExperience;
    if(contactMessageUpper) updateData.contactMessageUpper = contactMessageUpper;
    if(contactMessageLower) updateData.contactMessageLower = contactMessageLower;
    if(Progress) updateData.Progress = Progress;
    if(Education) updateData.Education = Education;
    if(Experience) updateData.Experience = Experience;
    if(CurrentFocus) updateData.CurrentFocus = CurrentFocus;
    if(ExperiencePortion) updateData.ExperiencePortion = ExperiencePortion;
 if(!updateData){
      return NextResponse.json({ message:"No data" },{ status: 400 })
    }

    await updateData.save();

    return NextResponse.json({
      updateData,
      message:"Success"
    }, {status:200})

  }catch(error){
    return NextResponse.json({ 
      message:"Somthing wants wrong",
      error: error.message
    }, {
      status:500
    })
  }

}
