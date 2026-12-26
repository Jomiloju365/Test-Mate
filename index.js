//Retrieve Data
//Declaring object variables
const addBtn = document.getElementById("addBtn")
const dialog = document.getElementById("subjectDialog")
const dialogSubmitBtn = document.getElementById("submitBtn")
const dialogCancelBtn = document.getElementById("cancelBtn")
const display = document.getElementById("display")
const subjectForm = document.getElementById("subjectForm")
const analyzeForm = document.getElementById("analyzeForm")

//Dialog opening function
function openDialog() {
  dialog.showModal()
}

//Dialog closing function
function closeDialog(event) {
  event.preventDefault()
  dialog.close()
}

//subject saving function
let subjects = JSON.parse(localStorage.getItem("subjects")) || []

async function saveSubject(event) {
  event.preventDefault()
  
  let subjectName = document.getElementById("subjectName")
  let subjectGrade = document.getElementById("subjectGrade")
  let targetGradeInput = document.getElementById("targetScore")
  let targetRecDialog = document.getElementById("targetRecDialog")
  
  let grade = Number(subjectGrade.value)
  if (grade > 100) {
    alert("Making your grade higher than 100 will automatically set it to 100")
    grade = 100
  }
  
  
  let targetGrade = Number(targetGradeInput.value)
  if (targetGrade > 100) {
    targetGrade = 100
  } else if (targetGrade != 0 && targetGrade < grade) {
    alert("Making your target grade  less than your current grade defaults it to 100")
    targetGrade = 100
  } else if (targetGrade == 0) {
    targetGrade = 100
    alert("Leaving your target Grade empty sets it to 100")
  }
  
  function recTarget() {
  let acceptRecBtn = document
    .getElementById("acceptRec")
  let declineRecBtn = document
    .getElementById("declineRec")
  
  targetRecDialog.showModal()
  
  return new Promise((resolve) => {
    
    acceptRecBtn.onclick = () => {
      targetRecDialog.close()
      resolve(70)
    }
    
    declineRecBtn.onclick = () => {
      targetRecDialog.close()
      resolve(targetGrade)
    }
    
  })
}
    
    if (targetGrade < 70) {
      targetGrade = await recTarget()
    } else if (targetGrade >= 70) {
      alert("Nice Target!")
    }
  
  let gap = targetGrade - grade
  
  subjects.push({
    id: Date.now(),
    subjectName: subjectName.value,
    subjectGrade: grade,
    rank: "",
    targetGrade: targetGrade,
    subjectGap: gap,
  })
  
  
  renderSubjects()
  subjectGrade.value = ""
  subjectName.value = ""
  targetGradeInput.value = ""
  closeDialog(event)
  
}

function deleteSubject(index) {
  
  subjects.splice(index, 1)
  subjects.splice(index, 1)
  localStorage.setItem("subjects", JSON.stringify(subjects))
  
  window.location.reload()
}

renderSubjects()

//subject rendering function
function renderSubjects() {
  display.innerHTML = ""
  for (let i = 0; i < subjects.length; i++) {
    const subject = subjects[i]
    const subjectBoard = document.createElement("div")
    subjectBoard.classList = "board"
    
    subjectBoard.innerHTML = `
      <p>${subject.subjectName} - Current Grade: ${subject.subjectGrade} - Target Grade: - ${subject.targetGrade} -  ${subject.rank}</p>
      <button onclick="deleteSubject(${i})">Delete</button>
    `
    
    display.appendChild(subjectBoard)
  }
}






addBtn.addEventListener("click", openDialog)
dialogCancelBtn.addEventListener("click", closeDialog)
subjectForm.addEventListener("submit", saveSubject)


//Calculations
const analyzeBtn = document.getElementById("analyzeBtn")



function analyze(event) {
  function totalScore() {
    let totalScore = JSON.parse(subjects[0].subjectGrade)
    for (var i = 1; i < subjects.length; i++) {
      totalScore = totalScore + JSON.parse(subjects[i].subjectGrade)
    }
    return totalScore
  }
  
  function averagePercentage() {
    let totalPercentage = totalScore()
    let averagePercentage = totalPercentage / subjects.length
    averagePercentage = averagePercentage.toFixed(2)
    
    return averagePercentage
  }
  
  function rankSubjects() {
    for (var i = 0; i < subjects.length; i++) {
      let determinantGrade = JSON.parse(subjects[i].subjectGrade)
      let subjectRank = subjects[i].rank
      
      if (determinantGrade > 69) {
        subjectRank = "🟢 Strong Subject"
        subjects[i].rank = subjectRank
      } else if (determinantGrade > 44) {
        subjectRank = "🟡 Average Subject"
        subjects[i].rank = subjectRank
      } else if (determinantGrade < 45) {
        subjectRank = "🔴 Weak Subject "
        subjects[i].rank = subjectRank
      }
      localStorage.setItem("subjects", JSON.stringify(subjects))
      
      
    }
    renderSubjects()
  }
  
  let hoursInput = document.getElementById("studyHoursInput")
  
  
  
  if (subjects.length > 0) {
    event.preventDefault()
    localStorage.setItem("subjects", JSON.stringify(subjects))
    const fullName = document.getElementById("fullNameInput").value
    const studyHours = document.getElementById("studyHoursInput").value
    
    let totalDisplayScore = totalScore()
    let percentageDisplay = averagePercentage()
    rankSubjects()
    let stats = {
      fullName: fullName,
      studyHours: studyHours,
      totalScore: totalDisplayScore,
      percentage: percentageDisplay,
    }
    localStorage.setItem("stats", JSON.stringify(stats))
    
    window.location.href = "displayPage.html"
  } else {
    alert("Add at least one subject")
  }
}

analyzeForm.addEventListener("submit", analyze)