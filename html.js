<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kanha Edits - CapCut Templates</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:Arial,sans-serif}
body{background:#0f0f14;color:#fff}
header{background:#171721;padding:15px;text-align:center;position:sticky;top:0;z-index:10}
header h1{color:#ff2e63;font-size:28px}
header p{color:#aaa;font-size:13px;margin-top:4px}
.search{padding:15px;max-width:700px;margin:auto}
.search input{width:100%;padding:13px;border-radius:30px;border:none;outline:none;font-size:16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:15px;padding:15px;max-width:1100px;margin:auto}
.card{background:#1b1b28;border-radius:15px;overflow:hidden;cursor:pointer}
.card img{width:100%;height:220px;object-fit:cover}
.card h3{font-size:15px;padding:10px}
.card span{color:#ff2e63;font-size:12px;padding:0 10px 12px;display:block}
#detail{display:none;max-width:700px;margin:auto;padding:20px;text-align:center}
#detail img{width:100%;max-width:350px;border-radius:15px}
.btn{display:block;background:#ff2e63;color:#fff;text-decoration:none;padding:15px;border-radius:12px;font-size:18px;font-weight:bold;margin:20px 0}
.back{background:#222232;color:#fff;border:none;padding:10px 20px;border-radius:30px;cursor:pointer}
footer{text-align:center;color:#777;padding:25px;font-size:13px}
</style>
</head>
<body>

<header>
<h1>KANHA EDITS</h1>
<p>Trending CapCut Templates Daily</p>
</header>

<div id="home">
<div class="search"><input id="search" placeholder="Search CapCut template..."></div>
<div class="grid" id="grid"></div>
</div>

<div id="detail"></div>
<footer>© Kanha Edits | All templates belong to their creators</footer>

<script>
// ===== YAHAN NAYA TEMPLATE ADD KARO =====
const templates = [
{title:"Trending Reels CapCut Template", img:"https://picsum.photos/400/550?1", link:"https://www.capcut.com/", desc:"Is template me apni 5 photo lagao, trending reel ready ho jayegi."},
{title:"2026 Memories CapCut Template", img:"https://picsum.photos/400/550?2", link:"https://www.capcut.com/", desc:"Purani yaadon wali viral reel ke liye best template."},
{title:"Speed Ramp CapCut Template", img:"https://picsum.photos/400/550?3", link:"https://www.capcut.com/", desc:"Slow motion aur speed ramp wala trending edit."},
{title:"Birthday CapCut Template", img:"https://picsum.photos/400/550?4", link:"https://www.capcut.com/", desc:"Birthday reel banane ke liye best template."},
];
// ======================================

function show(){
  const q=document.getElementById('search').value.toLowerCase();
  document.getElementById('grid').innerHTML=templates
  .filter(t=>t.title.toLowerCase().includes(q))
  .map(t=>`<div class="card" onclick="openDetail(${templates.indexOf(t)})">
    <img src="${t.img}"><h3>${t.title}</h3><span>CapCut Template</span></div>`).join('');
}
function openDetail(i){
  const t=templates[i];
  document.getElementById('home').style.display='none';
  const d=document.getElementById('detail'); d.style.display='block';
  d.innerHTML=`<button class="back" onclick="goHome()">← Back</button>
  <h2 style="margin:20px 0">${t.title}</h2><img src="${t.img}">
  <p style="color:#ccc;margin-top:15px;line-height:1.6">${t.desc}</p>
  <a class="btn" href="${t.link}" target="_blank">Check This Template On CapCut</a>
  <p style="color:#888;font-size:13px">Button par click karo, CapCut app khulega, Use Template par click karke apni photo/video lagao.</p>`;
  window.scrollTo(0,0);
}
function goHome(){
  document.getElementById('detail').style.display='none';
  document.getElementById('home').style.display='block';
}
document.getElementById('search').addEventListener('input',show);
show();
</script>
</body>
</html>
