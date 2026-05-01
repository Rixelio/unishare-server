const fs = require("fs");
const { google } = require("googleapis");
require("dotenv").config();


const auth = new google.auth.GoogleAuth({
    keyFile: "testing-unishare-db9d03072258.json", 
    scopes: ["https://www.googleapis.com/auth/drive"],
  })


const drive = google.drive({ version: "v3", auth });



async function uploadFile(file) {
  const fileMetadata = {
    name: file.originalname,
    parents: ["1GsGqSgLifUtkXt2TRrnxubD6gRCtJzvu"], 
  };
  const media = {
    mimeType: file.mimetype,
    body: fs.createReadStream(file.path),
  };

  const response = await drive.files.create({
    resource: fileMetadata,
    media: media,
    fields: "id",
  });

  
  await drive.permissions.create({
    fileId: response.data.id,
    requestBody: {
      role: "reader",
      type: "anyone",
    },
  });

  const viewLink = `https://drive.google.com/uc?id=${response.data.id}`;



  fs.unlinkSync(file.path);

  return viewLink;
}

module.exports  = {uploadFile};
