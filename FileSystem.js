import express from "express";
const app = express();
import fs from "fs";

//Write File
app.get("/write-file", (req, res) => {
  fs.writeFile("./Public/output.txt", "This is a test msg.", (err) => {
    if (err) {
      return res.status(500).send("Failed to write file");
    }
    res.send("File Written successfully");
  });
});

//Read Fie
app.get("/read-file", (req, res) => {
  fs.readFile("./Public/output.txt", (err, data) => {
    if (err) {
      return res.status(500).send("File not found");
    }

    res.setHeader("Content-Type", "text/plain");
    res.send(data);
  });
});

//Append File (add something)
app.get("/append-file", (req, res) => {
  fs.appendFile("./Public/new-output.txt", "\nNew Line Appended", (err) => {
    if (err) {
      return res.status(500).send("Failed To Append File");
    }
    res.send("Content Successfully Append");
  });
});

//Delete File
app.get("/delete-file", (req, res) => {
  fs.unlink("./Public/output.txt", (err) => {
    if (err) {
      return res.status(500).send("Failed to delete File");
    }
    res.send("File has deleted successfully");
  });
});

//Read Folder / directory
app.get("/read-folder", (req, res) => {
  fs.readdir("./Public", (err, files) => {
    if (err) {
      console.log(err);
      return;
    }
    res.send(files);
  });
});

//File Rename
app.get("/file-rename", (req, res) => {
  fs.rename("./Public/output.txt", "./Public/new-output.txt", (err) => {
    if (err) {
      return res.status(500).send("Failed to re-name");
    }
    res.send("File Re-Name Successfully");
  });
});

//Stream Data (Large Data)
app.get("/stream-text", (req, res) => {
  const fileStream = fs.createReadStream("./Public/new-output.txt");
  fileStream.on("open", () => {
    fileStream.pipe(res);
  });

  fileStream.on("error", () => {
    res.status(500).send("File not found or error reading file.");
  });
});

//Create Folder
app.get("/create-folder", (req, res) => {
  fs.mkdir("./Public/myFolder", (err) => {
    if (err) {
      return res.status(500).send("Error creating Folder");
    }
    res.send("Folder Created Successfully");
  });
});

//Re-name Folder
app.get("/reName-folder", (req, res) => {
  fs.rename("./Public/myFolder", "./Public/Rename-Folder", (err) => {
    if (err) {
      return res.status(500).send("Error renaming Folder");
    }
    res.send("Folder re-name successfully");
  });
});

//Delete Folder
app.get("/delete-folder", (req, res) => {
  fs.rmdir("./Public/Rename-Folder", (err) => {
    if (err) {
      return res.status(500).send("Error deleting folder");
    }
    res.send("Folder deleted successfully");
  });
});

//Read PDF File
app.get("/read-pdf", (req, res) => {
  fs.readFile("./Public/Exam-Answer.pdf", (err, data) => {
    if (err) {
      return res.status(500).send("Error to read PDF file");
    }

    res.setHeader("Content-Type", "application/pdf");
    res.send(data);
  });
});

//Read Json File
app.get("/read-json", (req, res) => {
  fs.readFile("./Public/data.json", (err, data) => {
    if (err) {
      return res.status(404).send("Not Found");
    }
    res.setHeader("Content-Type", "application/json");
    res.send(data);
  });
});

//Write Json File
app.get("/write-json", (req, res) => {
  const filePath = "./Public/data.json";
  const data = {
    name: "Ekram",
    email: "ekram@gmail.com",
    age: 22,
  };
  fs.writeFile(filePath, JSON.stringify(data), (err) => {
    if (err) {
      return res.status(500).send("Failed to write Json File");
    }
    res.send("Json File write successfully");
  });
});

//Write JSON file and keep existing data
// app.get("/append-json", (req, res) => {
//   const filePath = "./Public/data.json";
//   const NewData = {
//     name: "Neyaz",
//     email: "neyaz@gmail.com",
//     age: 22,
//   };

//   fs.readFile(filePath, (err, data) => {
//     if (err) {
//       return res.status(500).send("Failed to read Json File");
//     }

//     const jsonData;
//     jsonData = JSON.parse(data);

//     if (!Array.isArray(jsonData)) {
//       NewJsonData = [jsonData];
//     }

//     NewJsonData.push(NewData);

//     fs.writeFile(filePath, JSON.stringify(NewJsonData), (err) => {
//       if (err) {
//         return res.status(500).send("Failed to write Json File");
//       }
//       res.send("Json File write successfully");
//     });
//   });
// });

//Read Image FIle
app.get("/read-image", (req, res) => {
  fs.readFile("./Public/image.jpg", (err, data) => {
    if (err) {
      return res.status(500).send("Error to read Image");
    }

    res.setHeader("Content-Type", "image/jpeg");
    res.send(data);
  });
});

//Server
app.listen(3000, () => {
  console.log("File System Server Connected to Port 3k");
});
