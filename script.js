function updateData(){

    let d=document.getElementById("dateInput").value;
    let g=document.getElementById("goldInput").value;
    let s=document.getElementById("silverInput").value;

    if(d) document.getElementById("date").innerText="தேதி: "+d;
    if(g) document.getElementById("gold").innerText="தங்கம் 1g : ₹ "+g;
    if(s) document.getElementById("silver").innerText="வெள்ளி 1g : ₹ "+s;
}

/* DOWNLOAD */
function downloadImage(){
    html2canvas(document.getElementById("card"),{
        scale:3,
        useCORS:true,
        allowTaint:true
    }).then(canvas=>{
        let link=document.createElement("a");
        link.download="deen-rate.jpg";
        link.href=canvas.toDataURL("image/jpeg",1.0);
        link.click();
    }).catch(()=>{
        alert("Download error");
    });
}