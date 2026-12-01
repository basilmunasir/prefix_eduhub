(function(){
var WA="https://wa.me/918848341382?text="+encodeURIComponent("Hi Prefix EduHub, I’d like to book a free demo class for my child.");
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=WA;a.target="_blank";a.rel="noopener"});
document.getElementById("yr").textContent=new Date().getFullYear();

// Hero: prefixes that change the word
var words=[["pre","pare","Ready before the exam, not during it."],
["pro","gress","Small steps that add up."],
["re","vise","Go back until it sticks."],
["con","fident","Ask questions without fear."]];
var i=0,stem=document.getElementById("stem"),pre=document.getElementById("pre"),
rest=document.getElementById("rest"),cap=document.getElementById("cap");
function show(){var w=words[i];pre.textContent=w[0];rest.textContent=w[1];cap.textContent=w[2];
stem.classList.remove("swap");void stem.offsetWidth;stem.classList.add("swap")}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
setInterval(function(){i=(i+1)%words.length;show()},2800)}

// Syllabus chips
var notes={"CBSE":"Classes follow the CBSE syllabus and exam pattern, chapter by chapter.",
"ICSE":"Classes follow the ICSE syllabus and exam pattern, chapter by chapter.",
"IGCSE":"Classes follow the Cambridge IGCSE syllabus and exam style, including past-paper practice.",
"Kerala State":"Classes follow the Kerala State syllabus and exam pattern, chapter by chapter."};
var chips=document.querySelectorAll(".chip"),bnote=document.getElementById("bnote");
function pick(b){bnote.textContent=notes[b];chips.forEach(function(c){c.classList.toggle("on",c.dataset.b===b)})}
chips.forEach(function(c){c.addEventListener("click",function(){pick(c.dataset.b)})});
pick("CBSE");

// English / Malayalam
var ml={programs:"പ്രോഗ്രാമുകൾ",courses:"കോഴ്സുകൾ",contact:"ബന്ധപ്പെടുക",
cta:"സൗജന്യ ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യൂ",sub:"കെജി മുതൽ പ്ലസ് ടു വരെ, എല്ലാ വിഷയങ്ങളും ഓൺലൈനിൽ."};
var nodes=document.querySelectorAll("[data-i18n]"),en={};
nodes.forEach(function(n){en[n.dataset.i18n]=n.textContent});
var btn=document.getElementById("lang"),isML=false;
btn.addEventListener("click",function(){isML=!isML;
nodes.forEach(function(n){n.textContent=(isML?ml:en)[n.dataset.i18n]});
document.documentElement.lang=isML?"ml":"en";
btn.textContent=isML?"English":"മലയാളം";
btn.setAttribute("aria-label",isML?"Switch language to English":"Switch language to Malayalam")});
})();