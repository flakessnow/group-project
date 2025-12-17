/* ================= AUTH ================= */
function signup(){
  localStorage.setItem("user", document.getElementById("email").value);
  window.location = "login.html";
}
function login(){
  if(document.getElementById("email").value === localStorage.getItem("user")){
    window.location = "shboard.html";
  } else alert("Invalid login");
}
function logout(){
  localStorage.clear();
  window.location = "index.html";
}

/* ================= FILTER ================= */
function filterBooks(){
  const genre = genreFilter.value;
  const rating = +ratingFilter.value;
  document.querySelectorAll(".book-card").forEach(b=>{
    let show = true;
    if(genre && b.dataset.genre !== genre) show = false;
    if(rating && +b.dataset.rating < rating) show = false;
    b.style.display = show ? "block" : "none";
  });
}

/* ================= OPEN BOOK ================= */
function openBook(id){
  localStorage.setItem("currentBook", id);
  window.location = "ook.html";
}

/* ================= FONT SIZE ================= */
let fontSize = 18;
function applyFont(){
  document.querySelectorAll(".reader *").forEach(el=>{
    el.style.fontSize = fontSize + "px";
  });
}
function increaseFont(){
  fontSize += 2;
  applyFont();
}
function decreaseFont(){
  fontSize = Math.max(14, fontSize - 2);
  applyFont();
}
function toggleReaderMode(){
  document.body.classList.toggle("dark-reader");
}
function downloadPDF(){
  window.print();
}

/* ================= LOAD BOOK ================= */
if(location.pathname.includes("ook.html")) loadBook();

function loadBook(){
  const id = localStorage.getItem("currentBook");
  const title = bookTitle;
  const content = bookContent;

  const books = {
    fantasy:{title:"The Wizard’s Legacy",color:"#6a1b9a",gen:fantasyBook},
    science:{title:"Beyond Time and Space",color:"#0d47a1",gen:scienceBook},
    romance:{title:"Hearts Across Seasons",color:"#c2185b",gen:romanceBook},
    thriller:{title:"Shadows of the Unknown",color:"#263238",gen:thrillerBook}
  };

  title.innerText = books[id].title;
  document.documentElement.style.setProperty("--accent", books[id].color);
  content.innerHTML = books[id].gen();
  applyFont();
  loadBookmarks(id);
}

/* ================= CHAPTER GENERATORS ================= */

/* 🧙‍♂️ FANTASY — MAGIC & DESTINY */
function fantasyBook(){
  const chapters = [
    "Awakening of Magic","The Forbidden Scroll","Bloodline Secrets",
    "Trial of the Elements","The Broken Wand","Council of Elders",
    "The Cursed Forest","Arcane Discipline","Shadow Spell",
    "The Mage’s Oath","Runes of Power","The Betrayer",
    "Ancient Prophecy","The Lost Kingdom","Fire vs Ice",
    "Rise of Darkness","Sacrifice","Final Incantation",
    "Aftermath","Legacy Fulfilled"
  ];
  return chapters.map((c,i)=>chapterBlock(c,i,"magic")).join("");
}

/* 🧪 SCIENCE — LOGIC & DISCOVERY */
function scienceBook(){
  const chapters = [
    "Origin of the Universe","Nature of Time","Gravity Explained",
    "Quantum Reality","Parallel Dimensions","Dark Matter",
    "Black Holes","Speed of Light","Space-Time Fabric",
    "Cosmic Expansion","Entropy","Relativity",
    "Time Travel Theory","Multiverse","Human Curiosity",
    "Limits of Knowledge","Ethics of Science","Future Tech",
    "Beyond Equations","Scientific Legacy"
  ];
  return chapters.map((c,i)=>chapterBlock(c,i,"space")).join("");
}

/* ❤️ ROMANCE — EMOTION & GROWTH */
function romanceBook(){
  const chapters = [
    "First Glance","Unspoken Feelings","Missed Chances",
    "Distance","Jealousy","Understanding",
    "Silent Support","Conflict","Separation",
    "Memories","Healing","Unexpected Reunion",
    "Forgiveness","Trust","Fear of Loss",
    "Choosing Love","Commitment","Growth Together",
    "Shared Dreams","Forever"
  ];
  return chapters.map((c,i)=>chapterBlock(c,i,"love")).join("");
}

/* 🕵️ THRILLER — SUSPENSE & RISK */
function thrillerBook(){
  const chapters = [
    "The Crime Scene","First Suspect","Hidden Evidence",
    "False Lead","Secret Files","Betrayal",
    "Surveillance","The Chase","Underground Deal",
    "Threat Message","Inside Job","Double Cross",
    "Time Running Out","Psychological Trap","Last Witness",
    "Dead End","Unexpected Truth","Final Confrontation",
    "Case Closed","Shadows Remain"
  ];
  return chapters.map((c,i)=>chapterBlock(c,i,"dark")).join("");
}

/* ================= CHAPTER TEMPLATE ================= */
function chapterBlock(title,i,theme){
  return `
  <div class="chapter" id="chapter${i+1}">
    <h2>${title}</h2>
    <img src="https://picsum.photos/900/350?${theme}=${i}">
    <button onclick="bookmarkChapter(${i+1})">🔖 Bookmark</button>
    <textarea placeholder="Write notes..." oninput="saveNote(${i+1},this.value)"></textarea>
    <p>
      This chapter focuses on <b>${title.toLowerCase()}</b>, offering insight,
      lessons, and progression unique to this stage of the journey.
    </p>
    <p>
      The reader is encouraged to reflect, analyze, and grow based on the
      events and decisions presented here.
    </p>
  </div>`;
}

/* ================= BOOKMARKS & NOTES ================= */
function bookmarkChapter(ch){
  const b = localStorage.getItem("currentBook");
  const list = JSON.parse(localStorage.getItem(b+"_bm")||"[]");
  if(!list.includes(ch)) list.push(ch);
  localStorage.setItem(b+"_bm",JSON.stringify(list));
  loadBookmarks(b);
}
function loadBookmarks(b){
  if(!bookmarkList) return;
  bookmarkList.innerHTML="";
  (JSON.parse(localStorage.getItem(b+"_bm")||"[]"))
  .forEach(c=>bookmarkList.innerHTML+=`<li><a href="#chapter${c}">Chapter ${c}</a></li>`);
}
function saveNote(ch,text){
  localStorage.setItem(localStorage.getItem("currentBook")+"_note_"+ch,text);
}
