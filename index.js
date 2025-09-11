const express=require("express")
const nodemailer=require("nodemailer")
const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user: "caryminatiiiii@gmail.com",
        pass:"xuks rxch ztxa evym"
    }
});

function mail(a){
    let o="";
    for (const item of a.items) {
  o+=`${item.name} -> Qty: ${item.quantity}, Price: ${item.price}, Subtotal: ${item.subtotal}<br>`;
};
   let mailOptions= {from:"caryminatiiiii@gmail.com",
    to:`soumiltewari@gmail.com,keshavsingh4800@gmail.com,${a.mail}`,
    subject:"Order received",
    text:"Hi",
    html:`Order received From ${a.name}<br> Address ${a.address}<br> Mobile No ${a.mobileno}<br> Placed order from ${a.orderedFrom}<br>Email id ${a.mail}<br> Items ${o}<br> Total ${a.total}`}
    transporter.sendMail(mailOptions,(err,info)=>{
        if(err){
            return console.log("Error:",err)
        }
        console.log("Email sent: "+info.response);
    }
    )


}
app=express()

app.use(express.static("public"))
app.use(express.json());
app.post("/send",(req,res)=>{
    console.log(req.body);

    res.send("Data received")
    a=req.body
    mail(a)
}
    )

app.get("/",(req,res)=>{})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
