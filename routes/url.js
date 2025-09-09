const express= require("express");
const {handleGenerateNewShortURL,handleGetAanlytics}=require("../controllers/url");
const router=express.Router();

router.post('/',handleGenerateNewShortURL);

router.get('/analytics/:shortId', handleGetAanlytics);

module.exports=router;