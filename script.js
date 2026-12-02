// Shared responsive navigation
document.querySelectorAll(".menu-toggle").forEach(button=>button.addEventListener("click",()=>{
 const nav=document.querySelector(".nav"); const open=nav.classList.toggle("open"); button.setAttribute("aria-expanded",String(open));
}));

// Interactive transport model
const modes={
 diffusion:{kicker:"PASSIVE • NO ATP",title:"Simple diffusion",description:"Small nonpolar molecules move directly through the phospholipid bilayer from higher concentration toward lower concentration.",direction:"Down gradient",pathway:"Lipid bilayer",energy:"No direct ATP",status:"DIFFUSION",caption:"Net movement is down the concentration gradient.",protein:false,active:false},
 facilitated:{kicker:"PASSIVE • NO ATP",title:"Facilitated diffusion",description:"A channel or carrier protein provides a selective route for a substance moving down its gradient.",direction:"Down gradient",pathway:"Channel or carrier",energy:"No direct ATP",status:"FACILITATED DIFFUSION",caption:"A membrane protein provides a pathway, but movement remains down the gradient.",protein:true,active:false},
 active:{kicker:"ENERGY-COUPLED",title:"Active transport",description:"A transporter couples movement to an energy source, allowing a solute to move against its gradient.",direction:"Against gradient",pathway:"Energy-coupled pump",energy:"ATP or stored gradient energy",status:"ACTIVE TRANSPORT",caption:"Energy coupling makes uphill transport possible.",protein:true,active:true}
};
const tabs=document.querySelectorAll(".mechanism-tab");
if(tabs.length){
 const cloud=document.getElementById("particle-cloud"),protein=document.getElementById("lab-protein");
 tabs.forEach(tab=>tab.addEventListener("click",()=>{
  tabs.forEach(t=>t.classList.toggle("selected",t===tab));const m=modes[tab.dataset.mode];
  ["kicker","title","description","direction","pathway","energy"].forEach(key=>{const id=key==="kicker"?"lab-kicker":key==="title"?"lab-title":key==="description"?"lab-description":"lab-"+key;document.getElementById(id).textContent=m[key]});
  document.getElementById("model-status").textContent=m.status;document.getElementById("model-caption").textContent=m.caption;
  protein.classList.toggle("active",m.protein);cloud.classList.toggle("active-mode",m.active);cloud.classList.toggle("moving",!m.active);
 }));
}

// Five-question formative quiz
const questions=[
 {q:"Which substance is most likely to cross the phospholipid bilayer by simple diffusion?",a:["A sodium ion (Na⁺)","A large polar protein","Oxygen (O₂)","A glucose molecule"],correct:2,why:"Oxygen is small and nonpolar, so it can dissolve in the hydrophobic core of the bilayer and diffuse across."},
 {"q": "Which statement correctly describes facilitated diffusion?", "a": ["Molecules move from low to high concentration using ATP.", "Molecules move from high to low concentration with the assistance of a transport protein.", "Molecules move through the membrane using vesicles.", "Molecules move from high to low concentration without the assistance of a transport protein."], "correct": 1, "why": "Facilitated diffusion is a form of passive transport that uses membrane proteins to move substances down their concentration gradient without requiring ATP."},
 {q:"Osmosis is best described as the net movement of:",a:["Solute from low to high concentration","ATP through a channel","Water across a selectively permeable membrane","Proteins out of the cell"],correct:2,why:"Osmosis is net water movement across a selectively permeable membrane in response to differences in water potential."},
 {"q": "A cell contains a 10% salt solution and is placed in a 20% salt solution. Assuming salt cannot cross the membrane, what will happen to the cell?", "a": ["The cell will gain water and swell.", "The cell will remain unchanged.", "The cell will lose water and shrink.", "Salt will leave the cell through osmosis."], "correct": 2, "why": "The surrounding solution is hypertonic relative to the cell. Net water movement occurs from the hypotonic solution inside the cell toward the hypertonic solution outside the cell."},
 {q:"What distinguishes active transport from facilitated diffusion?",a:["Active transport always uses a vesicle","Active transport can move solutes against a gradient by coupling to energy","Facilitated diffusion requires ATP","Only active transport uses proteins"],correct:1,why:"Both mechanisms can use proteins. Active transport couples movement to energy and can move solutes against their electrochemical gradients."}
];
const qText=document.getElementById("question-text");
if(qText){
 let index=0,score=0,selected=null,answered=false;
 const list=document.getElementById("answer-list"),feedback=document.getElementById("feedback"),submit=document.getElementById("submit-answer"),next=document.getElementById("next-question");
 function render(){
  const q=questions[index];selected=null;answered=false;feedback.hidden=true;submit.hidden=false;submit.disabled=true;next.hidden=true;
  document.getElementById("progress-label").textContent=`QUESTION ${index+1} OF ${questions.length}`;
  document.getElementById("progress-fill").style.width=`${(index+1)/questions.length*100}%`;qText.textContent=q.q;list.innerHTML="";
  q.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer-option";b.textContent=String.fromCharCode(65+i)+". "+answer;b.addEventListener("click",()=>{if(answered)return;selected=i;list.querySelectorAll("button").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");submit.disabled=false});list.appendChild(b)});
 }
 submit.addEventListener("click",()=>{if(selected===null||answered)return;answered=true;const q=questions[index],correct=selected===q.correct;if(correct)score++;list.querySelectorAll("button").forEach((b,i)=>{if(i===q.correct)b.classList.add("correct");else if(i===selected)b.classList.add("incorrect")});feedback.hidden=false;feedback.innerHTML=`<strong>${correct?"Correct.":"Not quite."}</strong> ${q.why}`;submit.hidden=true;next.hidden=false;next.textContent=index===questions.length-1?"See results →":"Next question →"});
 next.addEventListener("click",()=>{index++;if(index<questions.length)render();else showResults()});
 function showResults(){document.getElementById("quiz-card").hidden=true;document.getElementById("quiz-result").hidden=false;document.getElementById("final-score").textContent=`${score} / ${questions.length}`;document.getElementById("result-message").textContent=score===5?"Excellent work. You have a strong grasp of the transport concepts.":score>=3?"Good progress. Review the explanations above and revisit the related learning modules.":"Use the explanations to review the fundamentals, then try again. Learning improves with practice."}
 document.getElementById("restart-quiz").addEventListener("click",()=>{index=0;score=0;document.getElementById("quiz-card").hidden=false;document.getElementById("quiz-result").hidden=true;render()});render();
}
