sessionStorage.clear();
/* ===== NAVIGATION ===== */
function goTo(page) {
  window.location.href = page;
}

/* ===== HOMEPAGE + ALERT CAROUSEL ===== */
window.addEventListener("load", function () {

  /* ===== CAROUSEL ===== */
  let current = 0;
  let slides = document.querySelectorAll(".alert-slide");

  function playSlide() {
    slides.forEach(s => {
      s.classList.remove("active");
      s.style.left = "100%";
    });

    slides[current].classList.add("active");

    current++;
    if (current >= slides.length) current = 0;
  }

  if (slides.length > 0) {
    playSlide();
    setInterval(playSlide, 5000);
  }

  /* ===== UNLOCK BUTTONS ===== */
let p2 = document.getElementById("phase2Btn");
let p3 = document.getElementById("phase3Btn");

/* ✅ FORCE LOCK FIRST (ALWAYS) */
if (p2) {
  p2.disabled = true;
  p2.classList.add("locked");
  p2.innerText = "Breach 2 🔒";
  p2.onclick = null;
}

if (p3) {
  p3.disabled = true;
  p3.classList.add("locked");
  p3.innerText = "Breach 3 🔒";
  p3.onclick = null;
}

/* ✅ UNLOCK ONLY IF COMPLETED */

// unlock Breach 2
if (sessionStorage.getItem("phase1Complete") === "true") {
  if (p2) {
    p2.disabled = false;
    p2.classList.remove("locked");
    p2.innerText = "Breach 2";
    p2.onclick = function() {
      goTo("phase2.html");
    };
  }
}

// unlock Breach 3
if (sessionStorage.getItem("phase2Complete") === "true") {
  if (p3) {
    p3.disabled = false;
    p3.classList.remove("locked");
    p3.innerText = "Breach 3";
    p3.onclick = function() {
      goTo("phase3.html");
    };
  }
}
}); 

/* ===== PHASE 1 ===== */
function openEmail(id, event) {

  // ✅ highlight selected email
let allEmails = document.querySelectorAll(".email-item");
allEmails.forEach(e => e.classList.remove("active"));

// ✅ add active class to clicked one
event.currentTarget.classList.add("active");

  let viewer = document.getElementById("viewer");
  let content = "";

  /* ===== EMAIL 1 (H) ===== */
  if (id === 1) {
    content = `
    <div class="email-full">
      <div class="email-header">
        <p><b>From:</b> HR Team (hr@ontario.ca)</p>
        <p><b>Subject:</b> Updated Benefits Information</p>
        <p class="email-date">May 22, 2026 - 9:00 AM</p>
      </div>
      <hr>
      <div class="email-body">

        <p>Hello team,</p>

        <p>
        Updated employment benefit programs have been revised for the upcoming cycle.
        These updates include expanded health coverage, reimbursement policies, and
        eligibility criteria across all departments.
        </p>

        <p>
        Employees are encouraged to review the document thoroughly, as changes may affect
        both full-time and part-time staff. Those with dependents should also confirm all
        submitted information remains accurate and current.
        </p>

        <p>
        The <span style="color: #0066cc; font-weight: bold; font-size: 18px;">H</span>R system has been updated accordingly, and all employees are asked to log in
        and review their records. Any corrections should be submitted before end-of-month
        processing.
        </p>

<p>If additional assistance is required, please contact the HR help desk. Thank you for your cooperation.</p>

        <br>
        <p>HR Department<br>Government of Ontario</p>
      </div>
    </div>`;
  }

  /* ===== EMAIL 2 (F) ===== */
  if (id === 2) {
    content = `
    <div class="email-full">
      <div class="email-header">
        <p><b>From:</b> IT Support (it@ontario.ca)</p>
        <p><b>Subject:</b> Maintenance Notice</p>
        <p class="email-date">May 22, 2026 - 10:00 AM</p>
      </div>
      <hr>
      <div class="email-body">

        <p>Good afternoon,</p>

        <p>
        System performance improvements and security updates will be deployed this evening.
        Maintenance is scheduled to run between 6:00 PM and 9:00 PM.
        </p>

        <p>
        During this period, users may experience limited access to internal systems,
        including network drives, email synchronization, and remote login services.
        </p>

        <p>
        We strongly recommend saving all open work and logging off systems prior to the
        maintenance window to prevent any data loss or interruptions.
        </p>

        <p>
        Following completion, all services will resume normal operation.
        Per<span style="color: #cc00aa; font-weight: bold; font-size: 18px;">f</span>ormance improvements should be noticeable.
        </p>

        <br>
        <p>IT Support Team</p>
      </div>
    </div>`;
  }

  /* ===== EMAIL 3 (I) ===== */
  if (id === 3) {
    content = `
    <div class="email-full">
      <div class="email-header">
        <p><b>From:</b> Team Lead (lead@ontario.ca)</p>
        <p><b>Subject:</b> Weekly Meeting Agenda</p>
        <p class="email-date">May 22, 2026 - 8:30 AM</p>
      </div>
      <hr>
      <div class="email-body">

        <p>Hi team,</p>

        <p>
        Please review the agenda below ahead of tomorrows team meeting.
        Attendance is expected, and all staff should be prepared to provide updates.
        </p>

        <p>
        Meeting discussion points w<span style="color: #00cc00; font-weight: bold; font-size: 18px;">i</span>ll include current workloads, performance metrics,
        operational improvements, and any ongoing challenges teams are facing.
        </p>

        <p>
        If there are additional topics that need to be addressed, please send them in
        advance so they can be incorporated into the discussion.
        </p>

<p>
Please prioritize key updates for efficiency.
</p>



        <br>
        <p>Team Lead</p>
      </div>
    </div>`;
  }

  /* ===== EMAIL 4 (S) ===== */
  if (id === 4) {
    content = `
    <div class="email-full">
      <div class="email-header">
        <p><b>From:</b> Corporate Security (security@ontario.ca)</p>
        <p><b>Subject:</b> Security Training Reminder</p>
        <p class="email-date">May 21, 2026 - 2:15 PM</p>
      </div>
      <hr>
      <div class="email-body">

        <p>Hello staff,</p>

        <p>
        This is a reminder that mandatory security training must be completed
        before the end of the quarter.
        </p>

        <p>
        The training module includes updated guidance on identifying phishing attempts,
        protecting sensitive information, and maintaining strong passwords.
        </p>

        <p>
        Employees who have not completed training will receive follow-up reminders.
        Completion tracking is monitored across all departments.
        </p>

        <p>
        All employee<span style="color: #cc5c00; font-weight: bold; font-size: 18px;">s</span> are expected to comply.
        </p>

        <br>
        <p>Security Team</p>
      </div>
    </div>`;
  }

  /* ===== EMAIL 5 (G) ===== */
  if (id === 5) {
    content = `
    <div class="email-full">
      <div class="email-header">
        <p><b>From:</b> Payroll (payroll@ontario.ca)</p>
        <p><b>Subject:</b> Pay Statement Available</p>
        <p class="email-date">May 21, 2026 - 5:00 PM</p>
      </div>
      <hr>
      <div class="email-body">

      <p>Hello staff,</p>

        <p>
        Your latest payroll statement is now available in the employee portal.
        </p>

        <p>
        The statement includes detailed information on hours worked, deductions,
        tax contributions, and final payment totals for the period.
        </p>

        <p>
        Please review all entries carefully and report discrepancies within
        five business days.
        </p>

        <p>
        Pa<span style="color: #cc003d; font-weight: bold; font-size: 18px;">g</span>e summaries are also included in the report.
        </p>

        <br>
        <p>Payroll Services</p>
      </div>
    </div>`;
  }

if (id === 6) {
  content = `
  <div class="email-full">
    <div class="email-header">
      <p><b>From:</b> Ashley Turner (it-support@ontario-secure.co)</p>
      <p><b>Subject:</b> URGENT: Unusual Activity Detected</p>
      <p class="email-date">May 22, 2026 - 9:14 AM</p>
    </div>
    <hr>
    <div class="email-body">

      <p>Dear Employee,</p>

      <p>
      We detected a login attempt from an unrecognized device outside your normal login pattern.
      </p>

      <p>
      For your protection, limited access may be applied automatically until this activity is verified.
      </p>

      <p style="color:#b30000; font-weight:bold;">
      Please complete verification within 20 minutes to avoid temporary account restriction.
      </p>

      <p>
      You can confirm your identity securely using the link below:
      </p>

      <p style="color:blue; text-decoration: underline; cursor:pointer;">
      https://secure-ops-authentication.co/verify
      </p>

      <p>
      This is an automated security notice. Do not ignore this message.
      </p>

      <br>

      <p>
      Ashley Turner<br>
      IT Security Operations<br>
      Ontario Secure Systems
      </p>

    </div>
  </div>`;
}

  /* ===== EMAIL 7 (N) ===== */
  if (id === 7) {
    content = `
    <div class="email-full">
      <div class="email-header">
        <p><b>From:</b> Facilities (facilities@ontario.ca)</p>
        <p><b>Subject:</b> Building Access Reminder</p>
        <p class="email-date">May 21, 2026 - 1:30 PM</p>
      </div>
      <hr>
      <div class="email-body">

      <p>Good afternoon,</p>

        <p>
        All staff must follow building access procedures at all times.
        </p>

        <p>
        Unauthorized access and tailgating continue to present security risks.
        Employees are reminded not to allow unverified individuals entry.
        </p>

        <p>
        Please ensure badges are visible and secure at all times.
        Report lost or stolen access cards immediately.
        </p>

        <p>
        Mai<span style="color: #b9ae0b; font-weight: bold; font-size: 18px;">n</span>tain proper access control practices.
        </p>

        <br>
        <p>Facilities Management</p>
      </div>
    </div>`;
  }
/* ===== EMAIL 8 (I) ===== */
if (id === 8) {
  content = `
  <div class="email-full">
    <div class="email-header">
      <p><b>From:</b> Administration Office (admin@ontario.ca)</p>
      <p><b>Subject:</b> Workspace Organization Reminder</p>
      <p class="email-date">May 20, 2026 - 4:45 PM</p>
    </div>
    <hr>
    <div class="email-body">

      <p>Good afternoon,</p>

      <p>
      This <span style="color: #ff256e; font-weight: bold; font-size: 18px;">i</span>s a reminder to all staff regarding workspace organization and
      end-of-day security practices.
      Maintaining a clean and secure workspace helps reduce the risk of
      sensitive information being exposed or misplaced.
      </p>

      <p>
      All employees are expected to follow the clean desk policy and ensure
      that confidential materials are not left unattended.
      This includes printed documents, login details, and company-issued devices.
      </p>

      <ul>
        <li>Lock your workstation when stepping away</li>
        <li>Store documents securely in drawers or cabinets</li>
        <li>Avoid leaving sensitive information visible</li>
      </ul>

      <p>
      Regular audits may be conducted to ensure compliance with these policies.
      Failure to follow guidelines may result in further review.
      </p>

      <p>
      If you have any questions regarding office procedures, please contact
      the administration team.
      </p>

      <br>

      <p>Administration Office<br>Government of Ontario</p>

    </div>
  </div>`;
}

  viewer.innerHTML = content;
}
/* ===== PHASE 2 CLEAN WORKING ===== */

let selectedEvents = [];

function toggleSelect(el) {
  let text = el.innerText.trim();

  if (el.classList.contains("selected")) {
    el.classList.remove("selected");
    selectedEvents = selectedEvents.filter(e => e !== text);
  } else {
    if (selectedEvents.length < 3) {
      el.classList.add("selected");
      selectedEvents.push(text);
    } else {
      alert("Select only 3 events");
    }
  }
}

function confirmSelection() {
  let correct = [
    "Followed someone into building",
    "Stole access card",
    "Used unlocked laptop"
  ];

  let selected = selectedEvents.slice().sort();
  let correctSorted = correct.slice().sort();

  if (JSON.stringify(selected) === JSON.stringify(correctSorted)) {

    alert("Correct! Move onto 'Arrange Timeline'.");

    let list = document.getElementById("eventsList");
    list.innerHTML = "";

    selectedEvents.forEach(e => {
      let li = document.createElement("li");
      li.innerText = e;
      li.draggable = true;
      list.appendChild(li);
    });

    list.style.display = "block";
    document.getElementById("checkBtn").style.display = "inline-block";

    enableDrag();

  } else {
    alert("Incorrect. Try again.");
  }
}

/* drag */
let draggedItem;

function enableDrag() {
  const items = document.querySelectorAll("#eventsList li");
  const list = document.getElementById("eventsList");

  items.forEach(item => {
    item.ondragstart = () => draggedItem = item;
  });

  list.ondragover = e => {
    e.preventDefault();
    list.appendChild(draggedItem);
  };
}

function checkOrder() {
  let items = [...document.querySelectorAll("#eventsList li")]
    .map(i => i.innerText.trim());

  let correct = [
    "Followed someone into building",
    "Stole access card",
    "Used unlocked laptop"
  ];

  if (JSON.stringify(items) === JSON.stringify(correct)) {

    alert("Correct! Move onto 'Unlock Code'.");

    document.getElementById("codeMessage").style.display = "block";

  } else {
    alert("Incorrect order. Try again.");
  }
}

/* ===== PHASE 3 ===== */
function selectRow(row, correct) {
  if (correct) {
    alert("Correct");
    window.location.href = "conclusion.html";
  } else {
    alert("Wrong");
  }
}

function selectDriver(isCorrect) {

  if (isCorrect) {
    alert("Correct. Unauthorized access identified.");
    window.location.href = "audit.html";
  } else {
    alert("No unauthorized activity found in this record.");
  }

}

/* ===== CONCLUSION ===== */
window.addEventListener("load", function () {

  let slides = document.querySelectorAll(".success-slide");
  let i = 0;

  if (slides.length > 0) {
    slides[i].classList.add("active");

    setInterval(() => {
      slides.forEach(s => s.classList.remove("active"));
      slides[i].classList.add("active");
      i = (i + 1) % slides.length;
    }, 6000);
  }

});

/* ===== PHASE 1 SUBMIT ===== */
function checkPasswordPhase1() {
  let input = document.getElementById("password").value;

  if (input === "FISHING") {
    alert("Correct! Moving to Breach 2...");
    
    // unlock next phase
    sessionStorage.setItem("phase1Complete", "true");

    // go to next page
    window.location.href = "phase2.html";
  } else {
    alert("Incorrect code. Try again.");
  }
}


/* ===== PHASE 2 SUBMIT ===== */
function checkPasswordPhase2() {
  let input = document.getElementById("password").value;

  if (input === "KEYBOARD") {
    alert("Correct! Moving to Breach 3...");

    // unlock next phase
    sessionStorage.setItem("phase2Complete", "true");

    // go to next page
    window.location.href = "phase3.html";
  } else {
    alert("Incorrect code. Try again.");
  }
}