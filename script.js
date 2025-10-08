document.addEventListener("DOMContentLoaded", () => {
  const tools = {

    "age": `
      <h2>Age Calculator</h2>
      <input type="date" id="dob">
      <button class="calc" onclick="calcAge()">Calculate</button>
      <p id="ageResult"></p>
    `,

    "bmi": `
      <h2>BMI Calculator</h2>
      <input type="number" id="weight" placeholder="Weight (kg)">
      <input type="number" id="height" placeholder="Height (m)">
      <button class="calc" onclick="calcBMI()">Calculate</button>
      <p id="bmiResult"></p>
    `,

    "temp": `
      <h2>Temperature Converter</h2>
      <input type="number" id="celsius" placeholder="Celsius">
      <button class="calc" onclick="toFahrenheit()">To Fahrenheit</button>
      <input type="number" id="fahrenheit" placeholder="Fahrenheit">
      <button class="calc" onclick="toCelsius()">To Celsius</button>
    `,

    "length": `
      <h2>Length Converter</h2>
      <input type="number" id="meters" placeholder="Meters">
      <button class="calc" onclick="toFeet()">To Feet</button>
      <input type="number" id="feet" placeholder="Feet">
      <button class="calc" onclick="toMeters()">To Meters</button>
    `,

    "weight": `
      <h2>Weight Converter</h2>
      <input type="number" id="kg" placeholder="Kilograms">
      <button class="calc" onclick="toPounds()">To Pounds</button>
      <input type="number" id="pounds" placeholder="Pounds">
      <button class="calc" onclick="toKg()">To Kilograms</button>
    `,

    "speed": `
      <h2>Speed Converter</h2>
      <input type="number" id="kmh" placeholder="Km/h">
      <button class="calc" onclick="toMph()">To Mph</button>
      <input type="number" id="mph" placeholder="Mph">
      <button class="calc" onclick="toKmh()">To Km/h</button>
    `,

    "area": `
      <h2>Area Converter</h2>
      <input type="number" id="sqm" placeholder="Square Meters">
      <button class="calc" onclick="toSqft()">To Sq Ft</button>
      <input type="number" id="sqft" placeholder="Square Feet">
      <button class="calc" onclick="toSqm()">To Sq Meters</button>
    `,

    "time": `
      <h2>Time Converter</h2>
      <input type="number" id="hours" placeholder="Hours">
      <button class="calc" onclick="toMinutes()">To Minutes</button>
      <input type="number" id="minutes" placeholder="Minutes">
      <button class="calc" onclick="toHours()">To Hours</button>
    `,

    "date-diff": `
      <h2>Date Difference</h2>
      <label>Start Date:</label>
      <input type="date" id="startDate">
      <label>End Date:</label>
      <input type="date" id="endDate">
      <button class="calc" onclick="calcDateDiff()">Calculate</button>
      <p id="dateDiffResult"></p>
    `,

    "percentage": `
      <h2>Percentage Calculator</h2>
      <input type="number" id="num1" placeholder="Value">
      <input type="number" id="num2" placeholder="Total">
      <button class="calc" onclick="calcPercent()">Calculate</button>
      <p id="percentResult"></p>
    `,

    "gpa": `
      <h2>GPA Calculator</h2>
      <p>Select Scale:
      <select id="scale">
        <option value="5">5.0</option>
        <option value="4">4.0</option>
      </select></p>
      <table id="gpaTable">
        <tr><th>Course Code</th><th>Units</th><th>Grade</th></tr>
      </table>
      <button class="calc" onclick="addCourse()">Add Course</button>
      <button class="calc" onclick="calcGPA()">Calculate GPA</button>
      <p id="gpaResult"></p>
    `,

    "typing": `
      <h2>Typing Speed Test</h2>
      <p>Type the text below:</p>
      <p id="sampleText">Smart people use SGE ToolCrib daily!</p>
      <textarea id="typedText" rows="4" placeholder="Start typing..."></textarea>
      <button class="calc" onclick="checkTyping()">Check Speed</button>
      <p id="typingResult"></p>
    `,

    "wordcount": `
      <h2>Word Counter</h2>
      <textarea id="textInput" rows="4" placeholder="Enter text..."></textarea>
      <button class="calc" onclick="countWords()">Count</button>
      <p id="wordResult"></p>
    `,"binary": `
      <h2>Binary Converter</h2>
      <input type="number" id="decimal" placeholder="Enter Decimal">
      <button class="calc" onclick="toBinary()">To Binary</button>
      <input type="text" id="binary" placeholder="Enter Binary">
      <button class="calc" onclick="toDecimal()">To Decimal</button>
    `,

    "storage": `
      <h2>Storage Converter</h2>
      <input type="number" id="kb" placeholder="Kilobytes">
      <button class="calc" onclick="toMb()">To MB</button>
      <input type="number" id="mb" placeholder="Megabytes">
      <button class="calc" onclick="toKb()">To KB</button>
    `,

    "textcase": `
      <h2>Text Case Converter</h2>
      <textarea id="caseText" rows="4" placeholder="Enter text..."></textarea>
      <button class="calc" onclick="toUpper()">UPPERCASE</button>
      <button class="calc" onclick="toLower()">lowercase</button>
      <p id="caseResult"></p>
    `,

    "love": `
      <h2>Love Calculator 💘</h2>
      <input type="text" id="name1" placeholder="Your Name">
      <input type="text" id="name2" placeholder="Partner's Name">
      <button class="calc" onclick="calcLove()">Calculate</button>
      <p id="loveResult"></p>
    `,

    "calorie": `
      <h2>Calorie Calculator</h2>
      <input type="number" id="ageCal" placeholder="Age">
      <input type="number" id="weightCal" placeholder="Weight (kg)">
      <input type="number" id="heightCal" placeholder="Height (cm)">
      <select id="genderCal">
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
      <button class="calc" onclick="calcCalories()">Calculate</button>
      <p id="calorieResult"></p>
    `,

    "due": `
      <h2>Due Date Calculator</h2>
      <input type="date" id="lmpDate">
      <button class="calc" onclick="calcDue()">Calculate</button>
      <p id="dueResult"></p>
    `,

    "password": `
      <h2>Password Generator</h2>
      <input type="number" id="passLength" placeholder="Length (8–32)">
      <button class="calc" onclick="generatePass()">Generate</button>
      <p id="passwordResult"></p>
    `
  };

  const modal = document.getElementById("tool-modal");
  const toolContent = document.getElementById("toolContent");
  const closeModal = document.getElementById("closeModal");

  document.querySelectorAll(".tool-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-tool");
      if (tools[key]) {
        toolContent.innerHTML = tools[key];
        modal.style.display = "flex";
      }
    });
  });

  closeModal.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
});

/* ---------- Tool Functions ---------- */
function calcAge() {
  const dob = document.getElementById("dob").value;
  if (!dob) return;
  const diff = Date.now() - new Date(dob).getTime();
  const age = new Date(diff).getUTCFullYear() - 1970;
  document.getElementById("ageResult").textContent = `You are ${age} years old.`;
}

function calcBMI() {
  const w = parseFloat(document.getElementById("weight").value);
  const h = parseFloat(document.getElementById("height").value);
  if (!w || !h) return;
  const bmi = (w / (h * h)).toFixed(2);
  document.getElementById("bmiResult").textContent = `BMI: ${bmi}`;
}

function toFahrenheit() {
  const c = parseFloat(document.getElementById("celsius").value);
  document.getElementById("fahrenheit").value = (c * 9/5 + 32).toFixed(2);
}
function toCelsius() {
  const f = parseFloat(document.getElementById("fahrenheit").value);
  document.getElementById("celsius").value = ((f - 32) * 5/9).toFixed(2);
}

function toFeet(){document.getElementById("feet").value=(parseFloat(document.getElementById("meters").value)*3.281).toFixed(2);}
function toMeters(){document.getElementById("meters").value=(parseFloat(document.getElementById("feet").value)/3.281).toFixed(2);}
function toPounds(){document.getElementById("pounds").value=(parseFloat(document.getElementById("kg").value)*2.205).toFixed(2);}
function toKg(){document.getElementById("kg").value=(parseFloat(document.getElementById("pounds").value)/2.205).toFixed(2);}
function toMph(){document.getElementById("mph").value=(parseFloat(document.getElementById("kmh").value)/1.609).toFixed(2);}
function toKmh(){document.getElementById("kmh").value=(parseFloat(document.getElementById("mph").value)*1.609).toFixed(2);}
function toSqft(){document.getElementById("sqft").value=(parseFloat(document.getElementById("sqm").value)*10.764).toFixed(2);}
function toSqm(){document.getElementById("sqm").value=(parseFloat(document.getElementById("sqft").value)/10.764).toFixed(2);}
function toMinutes(){document.getElementById("minutes").value=(parseFloat(document.getElementById("hours").value)*60).toFixed(2);}
function toHours(){document.getElementById("hours").value=(parseFloat(document.getElementById("minutes").value)/60).toFixed(2);}
function calcDateDiff(){let s=new Date(document.getElementById("startDate").value),e=new Date(document.getElementById("endDate").value);if(!s||!e)return;let d=Math.abs(e-s)/(1000*60*60*24);document.getElementById("dateDiffResult").textContent=`${d} days`; }
function calcPercent(){let v=parseFloat(document.getElementById("num1").value),t=parseFloat(document.getElementById("num2").value);if(!v||!t)return;document.getElementById("percentResult").textContent=`${((v/t)*100).toFixed(2)}%`; }

function addCourse(){let r=document.createElement("tr");r.innerHTML=`<td><input></td><td><input type='number'></td><td><input></td>`;document.getElementById("gpaTable").appendChild(r);}
function calcGPA(){
  let scale=parseFloat(document.getElementById("scale").value),rows=document.querySelectorAll("#gpaTable tr:not(:first-child)");
  let totalU=0,totalP=0;
  rows.forEach(r=>{
    let u=parseFloat(r.children[1].children[0].value)||0;
    let g=r.children[2].children[0].value.toUpperCase();
    let p={A:scale,B:scale-1,C:scale-2,D:scale-3,E:scale-4,F:0}[g]||0;
    totalU+=u; totalP+=p*u;
  });
  document.getElementById("gpaResult").textContent=`GPA: ${(totalP/totalU).toFixed(2)}`;
}

function checkTyping(){let s=document.getElementById("sampleText").textContent.trim(),t=document.getElementById("typedText").value.trim(),w=t.split(/\s+/).length,acc=(t===s)?100:(w/s.split(/\s+/).length*100).toFixed(1);document.getElementById("typingResult").textContent=`${w} words | Accuracy: ${acc}%`; }
function countWords(){let t=document.getElementById("textInput").value.trim();document.getElementById("wordResult").textContent=`${t.split(/\s+/).filter(Boolean).length} words`; }
function toBinary(){let n=parseInt(document.getElementById("decimal").value);document.getElementById("binary").value=n.toString(2);}
function toDecimal(){let b=document.getElementById("binary").value;document.getElementById("decimal").value=parseInt(b,2);}
function toMb(){document.getElementById("mb").value=(parseFloat(document.getElementById("kb").value)/1024).toFixed(2);}
function toKb(){document.getElementById("kb").value=(parseFloat(document.getElementById("mb").value)*1024).toFixed(2);}
function toUpper(){document.getElementById("caseResult").textContent=document.getElementById("caseText").value.toUpperCase();}
function toLower(){document.getElementById("caseResult").textContent=document.getElementById("caseText").value.toLowerCase();}
function calcLove(){let n1=document.getElementById("name1").value,n2=document.getElementById("name2").value;if(!n1||!n2)return;let p=Math.floor((n1.length+n2.length+Math.random()*50)%101);document.getElementById("loveResult").textContent=`Love Match: ${p}% 💖`; }
function calcCalories(){let a=parseInt(document.getElementById("ageCal").value),w=parseFloat(document.getElementById("weightCal").value),h=parseFloat(document.getElementById("heightCal").value),g=document.getElementById("genderCal").value;if(!a||!w||!h)return;let res=g==="male"?88.36+(13.4*w)+(4.8*h)-(5.7*a):447.6+(9.2*w)+(3.1*h)-(4.3*a);document.getElementById("calorieResult").textContent=`BMR: ${res.toFixed(2)} kcal/day`; }
function calcDue(){let l=new Date(document.getElementById("lmpDate").value);if(!l)return;let d=new Date(l.getTime()+280*24*60*60*1000);document.getElementById("dueResult").textContent=`Estimated Due Date: ${d.toDateString()}`; }
function generatePass(){let len=parseInt(document.getElementById("passLength").value)||8,chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*",pass="";for(let i=0;i<len;i++)pass+=chars.charAt(Math.floor(Math.random()*chars.length));document.getElementById("passwordResult").textContent=`Password: ${pass}`; }