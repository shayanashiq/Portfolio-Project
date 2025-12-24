import mongoos from "mongoose";

const Schema = mongoos.Schema({
    title:String,
    email:String,
    phoneNumber:Number,
    yearsofExperience:Number,
    contactMessageUpper:String,
    contactMessageLower:String,
    Progress:String,
    Education:String,
    Experience:String,
    CurrentFocus:String,
    ExperiencePortion:String,
    PersonImage:String,
    image:String,
    video:String,
});

const Info =
  mongoos.models.info || mongoos.model("info", Schema);

export default Info;