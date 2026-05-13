// script.js

function showSubjects(){

  let course = document.getElementById("course").value;

  let container = document.getElementById("subjectsContainer");

  let subjectsHTML = "";

  /* ENGINEERING */

  if(course === "engineering"){

    subjectsHTML = `

      <div class="input-group">
        <label>Mathematics Mark</label>
        <input type="number" id="sub1" placeholder="Enter Maths Mark">
      </div>

      <div class="input-group">
        <label>Physics Mark</label>
        <input type="number" id="sub2" placeholder="Enter Physics Mark">
      </div>

      <div class="input-group">
        <label>Chemistry Mark</label>
        <input type="number" id="sub3" placeholder="Enter Chemistry Mark">
      </div>

    `;

  }

  /* MEDICAL */

  else if(course === "medical"){

    subjectsHTML = `

      <div class="input-group">
        <label>Biology Mark</label>
        <input type="number" id="sub1" placeholder="Enter Biology Mark">
      </div>

      <div class="input-group">
        <label>Physics Mark</label>
        <input type="number" id="sub2" placeholder="Enter Physics Mark">
      </div>

      <div class="input-group">
        <label>Chemistry Mark</label>
        <input type="number" id="sub3" placeholder="Enter Chemistry Mark">
      </div>

    `;

  }

  /* ARTS */

  else if(course === "arts"){

    subjectsHTML = `

      <div class="input-group">
        <label>Language Mark</label>
        <input type="number" id="sub1" placeholder="Enter Language Mark">
      </div>

      <div class="input-group">
        <label>English Mark</label>
        <input type="number" id="sub2" placeholder="Enter English Mark">
      </div>

      <div class="input-group">
        <label>Main Subject Mark</label>
        <input type="number" id="sub3" placeholder="Enter Main Subject Mark">
      </div>

    `;

  }

  /* AGRICULTURE */

  else if(course === "agriculture"){

    subjectsHTML = `

      <div class="input-group">
        <label>Biology Mark</label>
        <input type="number" id="sub1" placeholder="Enter Biology Mark">
      </div>

      <div class="input-group">
        <label>Chemistry Mark</label>
        <input type="number" id="sub2" placeholder="Enter Chemistry Mark">
      </div>

      <div class="input-group">
        <label>Agriculture Subject Mark</label>
        <input type="number" id="sub3" placeholder="Enter Agriculture Mark">
      </div>

    `;

  }

  /* LAW */

  else if(course === "law"){

    subjectsHTML = `

      <div class="input-group">
        <label>History Mark</label>
        <input type="number" id="sub1" placeholder="Enter History Mark">
      </div>

      <div class="input-group">
        <label>English Mark</label>
        <input type="number" id="sub2" placeholder="Enter English Mark">
      </div>

      <div class="input-group">
        <label>Political Science Mark</label>
        <input type="number" id="sub3" placeholder="Enter Political Science Mark">
      </div>

    `;

  }

  container.innerHTML = subjectsHTML;

}

/* CALCULATE */

function calculateCutoff(){

  let course = document.getElementById("course").value;

  if(course === ""){

    alert("Please select a course");

    return;

  }

  let s1 = parseFloat(document.getElementById("sub1").value);

  let s2 = parseFloat(document.getElementById("sub2").value);

  let s3 = parseFloat(document.getElementById("sub3").value);

  if(
    isNaN(s1) ||
    isNaN(s2) ||
    isNaN(s3)
  ){

    alert("Please enter all marks");

    return;

  }

  if(
    s1 > 100 || s2 > 100 || s3 > 100 ||
    s1 < 0 || s2 < 0 || s3 < 0
  ){

    alert("Marks should be between 0 and 100");

    return;

  }

  let cutoff = 0;

  /* ENGINEERING FORMULA */

  if(course === "engineering"){

    cutoff = s1 + (s2 / 2) + (s3 / 2);

  }

  /* OTHER COURSES */

  else{

    cutoff = (s1 + s2 + s3) / 3;

  }

  cutoff = cutoff.toFixed(2);

  document.getElementById("resultBox").style.display = "block";

  document.getElementById("cutoffResult").innerText = cutoff;

  let message = "";

  if(cutoff >= 190){

    message = "Excellent Score!";

  }
  else if(cutoff >= 170){

    message = "Very Good Score!";

  }
  else if(cutoff >= 150){

    message = "Good Score!";

  }
  else{

    message = "Keep Improving!";

  }

  document.getElementById("cutoffMessage").innerText = message;

}