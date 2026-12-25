<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CapTemplate</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#101322;color:white;font-family:Arial}
header{padding:20px;background:#1b2035;color:#a99aff;font-size:25px;font-weight:bold}
.hero{text-align:center;padding:30px 15px;background:linear-gradient(130deg,#5936b8,#15182c)}
input,select{width:100%;padding:13px;margin:8px 0;border:0;border-radius:8px}
button{padding:11px;border:0;border-radius:8px;background:#8066ff;color:white;cursor:pointer}
h2{padding:0 15px}
.admin{background:#202941;margin:15px;padding:15px;border-radius:12px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px}
.card{background:#222941;border-radius:12px;overflow:hidden;padding-bottom:12px}
.card video{width:100%;height:160px;object-fit:cover;background:#080b12}
.card h3{padding:0 10px}
.card button{margin:5px 10px}
.small{font-size:12px;color:#aaa;padding:0 10px}
#message{padding:10px;color:#a99aff}
footer{text-align:center;padding:25px;color:#aaa}
</style>
</head>
<body>

<header>CapTemplate ✨</header>

<div class="hero">
<h1>Trending Templates</h1>
<p>Create. Edit. Share.</p>
<input id="search" placeholder="Search Templates..." oninput="render()">
</div>

<h2>➕ Add Your Template</h2>
<div class="admin">
<form id="form">
<label>Template Name</label>
<input id="name" placeholder="Enter template name" required>

<label>Category</label>
<select id="category">
<option>Trending</option>
<option>Love</option>
<option>Attitude</option>
<option>Birthday</option>
<option>Sad</option>
<option>Beat Sync</option>
</select>

<label>Upload Video From Gallery</label>
<input id="video" type="file" accept="video/*">

<label>CapCut Template Link</label>
<input id="link" type="url" placeholder="Paste CapCut link">

<button type="submit">Publish Template</button>
</form>
<p id="message"></p>
</div>

<h2>🌟 Latest Templates</h2>
<div class="grid" id="items"></div>

<footer>© 2026 CapTemplate</footer>

<script>
let db;

const request = indexedDB.open("CapTemplateDB",1);

request.onupgradeneeded = function(e){
 db=e.target.result;
 db.createObjectStore("templates",{keyPath:"id"});
};

request.onsuccess = function(e){
 db=e.target.result;
 render();
};

request.onerror = function(){
 document.getElementById("message").textContent=
 "Storage open nahi hua. Browser settings check karein.";
};

document.getElementById("form").onsubmit=async function(e){
 e.preventDefault();

 if(!db) return;

 const name=document.getElementById("name").value.trim();
 const category=document.getElementById("category").value;
 const file=document.getElementById("video").files[0];
 const link=document.getElementById("link").value.trim();

 if(!file && !link){
  alert("Video ya CapCut link zaroor add karein.");
  return;
 }

 if(file && !file.type.startsWith("video/")){
  alert("Please video file select karein.");
  return;
 }

 if(link){
  try{
   const url=new URL(link);
   if(url.protocol!=="https:"){
    alert("Valid HTTPS link dalein.");
    return;
   }
  }catch{
   alert("Valid CapCut link dalein.");
   return;
  }
 }

 const item={
  id:Date.now(),
  name:name,
  category:category,
  link:link,
  video:file || null
 };

 const tx=db.transaction("templates","readwrite");
 tx.objectStore("templates").add(item);

 tx.oncomplete=function(){
  document.getElementById("form").reset();
  document.getElementById("message").textContent=
   "Template successfully published! 🎉";
  render();
 };

 tx.onerror=function(){
  alert("Template save nahi hua. Storage space check karein.");
 };
};

function render(){
 if(!db)return;

 const tx=db.transaction("templates","readonly");
 const req=tx.objectStore("templates").getAll();

 req.onsuccess=function(){
  const list=req.result.reverse();
  const q=document.getElementById("search").value.toLowerCase();
  const area=document.getElementById("items");
  area.innerHTML="";

  const filtered=list.filter(x=>
   (x.name+" "+x.category).toLowerCase().includes(q)
  );

  if(!filtered.length){
   area.textContent="Abhi koi template nahi mila.";
  }

  filtered.forEach(x=>{
   const card=document.createElement("div");
   card.className="card";

   if(x.video){
    const video=document.createElement("video");
    video.src=URL.createObjectURL(x.video);
    video.controls=true;
    video.preload="metadata";
    card.appendChild(video);
   }else{
    const placeholder=document.createElement("div");
    placeholder.style.cssText=
    "height:160px;background:#34365c;display:grid;place-items:center;font-size:40px";
    placeholder.textContent="🎬";
    card.appendChild(placeholder);
   }

   const title=document.createElement("h3");
   title.textContent=x.name;
   card.appendChild(title);

   const cat=document.createElement("p");
   cat.className="small";
   cat.textContent=x.category;
   card.appendChild(cat);

   if(x.link){
    const a=document.createElement("a");
    a.href=x.link;
    a.target="_blank";
    a.rel="noopener noreferrer";
    const btn=document.createElement("button");
    btn.textContent="Use Template";
    a.appendChild(btn);
    card.appendChild(a);
   }

   const del=document.createElement("button");
   del.textContent="Delete";
   del.style.background="#b83250";
   del.onclick=function(){
    if(confirm("Delete this template?")){
     const t=db.transaction("templates","readwrite");
     t.objectStore("templates").delete(x.id);
     t.oncomplete=render;
    }
   };
   card.appendChild(del);

   area.appendChild(card);
  });
 };
}
</script>

</body>
</html>
