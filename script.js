const FORM_NAME = "digitalassociationd";

const rounds = [

  {
    title: "ROUND 1 — THE ENCRYPTED MESSAGE",

    evidence: `Recovered message A:
WKH EOXH EDGJH ZDV ERUURZHG

Recovered message B:
QRWH: WKH FORFN LV QRW ORFDO



Investigation task:
1. Decode both messages.
2. What important object should the investigation focus on?`
  },

  {
    title: "ROUND 2 — THE IDENTITY TRAP",

    evidence: `Badge records:

B-11 = Arjun
B-17 = Mira
B-23 = Dev
B-29 = Kabir

Clues:
1. The borrowed badge number is odd.
2. It is greater than 15.
3. It is smaller than 20.

Investigation task:
1. Which badge was borrowed?
2. Who owns that badge?
3. Does the badge owner necessarily have to be the person who used it?`
  },

  {
    title: "ROUND 3 — THE PASSWORD PUZZLE",

    evidence: `A password-protected BACKUP folder was discovered.

Password clues:
1. The password has exactly five characters.
2. It starts with the first letter of PROJECT.
3. It ends with the last letter of ORBIT.
4. The second character is the number of letters in ORBIT.
5. The third character is X.
6. The fourth character is Y.

Investigation task:
Find the five-character password and identify which folder it unlocks.`
  },

  {
    title: "ROUND 4 — THE FILE FORMAT MYSTERY",

    evidence: `Four files were discovered inside the BACKUP folder.

File A = .jpg
File B = .pdf
File C = .zip
File D = .mp3

Clues:
1. The required file contains multiple files.


Investigation task:
1. Which file matches  the clues?
2. What is its file format?
3. What type of information might be stored inside it?`
  },

  {
    title: "ROUND 5 — THE CODE BREAKER",

    evidence: `Three pieces of code were recovered from the BACKUP folder.

QUESTION 1 :

let project = "ORBIT";
console.log(project.length);

QUESTION 2 — POSTFIX EVALUATION:

9 3 /

QUESTION 3 :

let workstation = "PC-0";
let number = 3;

console.log(workstation + number);

Investigation task:
1. What is the output of Question 1?
2. Evaluate the postfix expression.
3. What is the output of Question 3?

Final clue:
The recovered code points towards a particular workstation. Investigate its records in the next round.`
  },

  {
    title: "ROUND 6 — THE WORKSTATION MYSTERY",

    evidence: `EVIDENCE A — NUMBER CODE:

8 – 15 – 12 – 4

Hint:

EVIDENCE B — WORKSTATION RECORDS:

PC-01 = Arjun
PC-02 = Mira
PC-03 = Dev
PC-04 = Kabir

EVIDENCE C — ACTIVITY RECORD:

The system log shows that suspicious file activity originated from PC-03.

Investigation task:
1. Decode the number sequence.
2. Who is assigned to PC-03?
3. Who is linked to the suspicious file activity?
4. Whose badge was identified as borrowed in Round 2?

`
  },

  {
    title: "ROUND 7 — THE FINAL VERDICT",
    points: 20,

    evidence: `EVIDENCE A — FILE ACTIVITY LOG:

File Name: PROJECT_ORBIT
Original Location: FINAL
New Location: HOLD
Workstation: PC-03
User: Dev

EVIDENCE B — BADGE ACCESS RECORD:

Badge B-17
Owner: Mira
Actual User: Dev
Status: Used

Badge B-23
Owner: Dev
Actual User: —
Status: Temporarily inactive

EVIDENCE C — VERSION REPORT:

Version 2.1 — Approved
Version 2.2 — Uploaded

EVIDENCE D — SYSTEM NOTE:

"Do not publish until the version mismatch is checked."

Final questions:
1. Who moved PROJECT_ORBIT?
2. Which workstation was used?
3. Whose badge was used?
4. Why did Dev use Mira's badge?
5. Why was PROJECT_ORBIT moved to HOLD?
6. Was the file stolen or temporarily moved for verification?
7. Explain the complete incident using evidence from all seven rounds - in short
`
  }

];


// DISPLAY ALL SEVEN ROUNDS

const roundsContainer =
  document.getElementById("roundsContainer");

rounds.forEach((round, index) => {

  const card = document.createElement("section");
  card.className = "round-card";

  const heading = document.createElement("h3");
  heading.textContent = round.title;

  const points = document.createElement("p");
  points.className = "section-note";


  const evidence = document.createElement("div");
  evidence.className = "evidence";
  evidence.textContent = round.evidence;

  const label = document.createElement("label");
  label.textContent = "Your team's answer";

  const textarea = document.createElement("textarea");
  textarea.id = `round${index + 1}`;
  textarea.name = `round${index + 1}`;
  textarea.placeholder = "Write your answer here...";
  textarea.maxLength = 5000;
  textarea.required = true;

  label.appendChild(textarea);

  card.append(heading, points, evidence, label);

  roundsContainer.appendChild(card);

});




// NETLIFY FORM SUBMISSION

const submitButton =
  document.getElementById("submitButton");

const message =
  document.getElementById("message");


submitButton.addEventListener("click", async function () {

  if (submitButton.disabled) return;

  const teamName =
    document.getElementById("teamName").value.trim();

  const member1 =
    document.getElementById("member1").value.trim();

  const member2 =
    document.getElementById("member2").value.trim();

  const finalVerdict =
    document.getElementById("finalVerdict").value.trim();

  const confirmed =
    document.getElementById("confirmAnswers").checked;


  if (!teamName || !member1 || !member2) {

    showMessage(
      "Please complete all team registration fields.",
      "#ff7180"
    );

    return;
  }


  const answers = {};

  for (let i = 1; i <= 7; i++) {

    const answer =
      document.getElementById(`round${i}`).value.trim();

    if (!answer) {

      showMessage(
        `Please complete Round ${i}.`,
        "#ff7180"
      );

      document.getElementById(`round${i}`).focus();

      return;
    }

    answers[`round${i}`] = answer;

  }


  if (!finalVerdict) {

    showMessage(
      "Please enter your final detective verdict.",
      "#ff7180"
    );

    return;
  }


  if (!confirmed) {

    showMessage(
      "Please confirm your final answers.",
      "#ff7180"
    );

    return;
  }


  const formData = new URLSearchParams();

  formData.append("form-name", FORM_NAME);
  formData.append("bot-field", "");

  formData.append("teamName", teamName);
  formData.append("member1", member1);
  formData.append("member2", member2);

  for (let i = 1; i <= 7; i++) {

    formData.append(
      `round${i}`,
      answers[`round${i}`]
    );

  }

  formData.append("finalVerdict", finalVerdict);

  formData.append(
    "submittedAt",
    new Date().toISOString()
  );

  formData.append(
    "status",
    "Submitted - Pending Manual Review"
  );


  submitButton.disabled = true;
  submitButton.textContent = "SUBMITTING...";

  showMessage(
    "Sending your investigation report...",
    "#36d9ed"
  );


  try {

    const response = await fetch("/", {

      method: "POST",

      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded"
      },

      body: formData.toString()

    });


    if (!response.ok) {

      throw new Error(
        `Submission failed: HTTP ${response.status}`
      );

    }


    showMessage(
      "SUCCESS! Your investigation report has been submitted.",
      "#52e0a0"
    );

    submitButton.textContent =
      "SUBMITTED SUCCESSFULLY";


    document.querySelectorAll("input, textarea").forEach(field => {

      field.disabled = true;

    });


  } catch (error) {

    console.error(
      "Netlify submission error:",
      error
    );

    showMessage(
      "Submission failed. Please try again.",
      "#ff7180"
    );

    submitButton.disabled = false;

    submitButton.textContent =
      "RETRY SUBMISSION";

  }

});


// MESSAGE FUNCTION

function showMessage(text, color) {

  message.textContent = text;
  message.style.color = color;

}