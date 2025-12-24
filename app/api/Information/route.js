export const runtime = "nodejs";

import { NextResponse } from "next/server";
import connectDataBase from "../../lib/connectionDB";
import Info from "../../Schema/infoModel";
import cloudinary from "../../utilities/cloudinary";
import {authenticateToken} from "../../MIddelwares/authMiddelwares";
// import requireAdmin from "../../Middelwares/authMiddelwares";


export async  function POST(request) {
  try {
    await connectDataBase();


    const user = authenticateToken(request);
    // OPTIONAL: check admin
    if (!user || !user.isAdmin) {
      return NextResponse.json(
        { error: true, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();

    // TEXT FIELDS
    const title = formData.get("title");
    const email = formData.get("email");
    const phoneNumber = formData.get("phoneNumber");
    const yearsofExperience = formData.get("yearsofExperience");
    const contactMessageUpper = formData.get("contactMessageUpper");
    const contactMessageLower = formData.get("contactMessageLower");
    const Progress = formData.get("Progress");
    const Education = formData.get("Education");
    const Experience = formData.get("Experience");
    const CurrentFocus = formData.get("CurrentFocus");
    const ExperiencePortion = formData.get("ExperiencePortion");

    // FILES
    const personImageFile = formData.get("PersonImage");
    const imageFile = formData.get("image");
    const videoFile = formData.get("video");

    if (
      !title || !email || !phoneNumber || !yearsofExperience ||
      !contactMessageUpper || !contactMessageLower ||
      !Progress || !Education || !Experience ||
      !CurrentFocus || !ExperiencePortion
    ) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    let PersonImageUrl = "";
    let imageUrl = "";
    let videoUrl = "";

     // PersonIMAGE UPLOAD
    if (personImageFile) {
      const buffer = Buffer.from(await personImageFile.arrayBuffer());

      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { 
            folder: "images",
            // resource_type: "auto",
           },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(buffer);
      });

      PersonImageUrl = uploadResult.secure_url;
    }

    // IMAGE UPLOAD
    if (imageFile) {
      const buffer = Buffer.from(await imageFile.arrayBuffer());

      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { 
            folder: "images",
            // resource_type: "auto",
           },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(buffer);
      });

      imageUrl = uploadResult.secure_url;
    }

    // VIDEO UPLOAD
    if (videoFile) {
      const buffer = Buffer.from(await videoFile.arrayBuffer());

      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { 
            folder: "videos", 
            resource_type: "video" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(buffer);
      });

      videoUrl = uploadResult.secure_url;
    }
    

    const newData = new Info({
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
      PersonImage: PersonImageUrl,
      image: imageUrl,
      video: videoUrl
    });

    await newData.save();

    return NextResponse.json(
      { message: "Success", data: newData },
      { status: 201 }
    );

  } catch (error) {
    console.error(error);
     if (error.message === "Unauthorized") {
    return NextResponse.json(
      { error: true, message: "Unauthorized" },
      { status: 401 }
    );
  }
    return NextResponse.json(
      { message: "Something went wrong", error: error.message },
      { status: 500 }
    );
  }
}

export async function GET( res) {
  try {
      const data = await Info.find();

      console.log(data);
    if(!data){
      return NextResponse.json({ message:"No data" })}
   
    return NextResponse.json(
      {
        data,
        message: "Success",
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Something went wrong",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// export async function PUT(req){
  
//   const data = await req.json();
//   console.log(data);
//    const {
//     title, 
//     email, 
//     phoneNumber, 
//     yearsofExperience, 
//     contactMessageUpper, 
//     contactMessageLower, 
//     Progress, 
//     Education, 
//     Experience, 
//     CurrentFocus, 
//     ExperiencePortion, 
//     image, 
//     video
//   } = data;

//   try{

//     const updateData = await Info.findOne();

//        if(!updateData){
//       return NextResponse.json({ message:"No data" },{ status: 400 })
//     }

//      if(title) updateData.title = title;
//     if(email) updateData.email = email;
//     if(phoneNumber) updateData.phoneNumber = phoneNumber;
//     if(yearsofExperience) updateData.yearsofExperience = yearsofExperience;
//     if(contactMessageUpper) updateData.contactMessageUpper = contactMessageUpper;
//     if(contactMessageLower) updateData.contactMessageLower = contactMessageLower;
//     if(Progress) updateData.Progress = Progress;
//     if(Education) updateData.Education = Education;
//     if(Experience) updateData.Experience = Experience;
//     if(CurrentFocus) updateData.CurrentFocus = CurrentFocus;
//     if(ExperiencePortion) updateData.ExperiencePortion = ExperiencePortion;


//    await updateData.save();

//     return NextResponse.json({
//       updateData,
//       message:"Success"
//     }, {status:200})

//   }catch(error){
//     return NextResponse.json({ 
//       message:"Somthing wants wrong",
//       error: error.message
//     }, {
//       status:500
//     })
//   }

// }

export async function PUT(req){
  try{
   await connectDataBase();

   const formData = await req.formData();
   console.log(formData);

    const title = formData.get("title");
    const email = formData.get("email");
    const phoneNumber = formData.get("phoneNumber");
    const yearsofExperience = formData.get("yearsofExperience");
    const contactMessageUpper = formData.get("contactMessageUpper");
    const contactMessageLower = formData.get("contactMessageLower");
    const Progress = formData.get("Progress");
    const Education = formData.get("Education");
    const Experience = formData.get("Experience");
    const CurrentFocus = formData.get("CurrentFocus");
    const ExperiencePortion = formData.get("ExperiencePortion");

    // FILES
    const imageFile = formData.get("image");
    const videoFile = formData.get("video");

     if (
      !title || !email || !phoneNumber || !yearsofExperience ||
      !contactMessageUpper || !contactMessageLower ||
      !Progress || !Education || !Experience ||
      !CurrentFocus || !ExperiencePortion
    ) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    //let imageUrl = "";
    let videoUrl = "";

    // IMAGE UPLOAD
    if (imageFile) {
      const buffer = Buffer.from(await imageFile.arrayBuffer());
 let imageUrl = "";
      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { 
            folder: "images",
            // resource_type: "auto",
           },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(buffer);
      });

      imageUrl = uploadResult.secure_url;
    }

    // VIDEO UPLOAD
    if (videoFile) {
      const buffer = Buffer.from(await videoFile.arrayBuffer());

      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { 
            folder: "videos", 
            resource_type: "video" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(buffer);
      });

      videoUrl = uploadResult.secure_url;
    }

    const updateData = await Info.findOne();

       if(!updateData){
      return NextResponse.json({ message:"No data" },{ status: 400 })
    }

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
    if(imageFile) updateData.image = imageFile;
    // if(videoFile) updateData.video = videoFile;

   await updateData.save();

   return NextResponse.json({
     updateData,
     message:"Success"
   })


   }catch(error){
    return NextResponse.json({ 
      message:"Somthing wants wrong",
      error: error.message
    }, {
      status:500
    })

   }
}
