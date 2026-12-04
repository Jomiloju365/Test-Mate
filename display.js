

function displayToPage() {
  const fullName = document.getElementById("fullName")
const studyHours = document.getElementById("studyHours")
const totalScore = document.getElementById("totalScore")
const percentage = document.getElementById("percentage")

  
  
  const stats = JSON.parse(localStorage.getItem("stats"))
  let subjects = JSON.parse(localStorage.getItem("subjects")) 
  fullName.textContent = stats.fullName
  studyHours.textContent = `Study Hours: ${stats.studyHours} hours`
  totalScore.textContent = `Total Score: ${stats.totalScore}/${100 * subjects.length}`
  percentage.textContent = `Average Percentage: ${stats.percentage}%`



}


  
function studyGuide() {
  const subjects = JSON.parse(localStorage.getItem("subjects")) 
  const stats = JSON.parse(localStorage.getItem("stats"))
 
 console.log(subjects)
  let studyGuide =  []
  
  let studyHours = stats.studyHours
  let studyMinutes = (studyHours * 60)
  console.log(studyMinutes)
  
  let totalGap = 0
  
  for (var i = 0; i < subjects.length; i++) {
    let subjectGap = subjects[i].subjectGap
    
    totalGap = subjectGap + totalGap
  }
  
  // timei = T × (gapi / Σjgapj)
   for (var i = 0; i < subjects.length; i++) {
    let subjectStudyMinutes = studyMinutes * (subjects[i].subjectGap / totalGap)
    
    let subjectStudyHours =  `${Math.floor(subjectStudyMinutes / 60)} hours and ${Math.floor(subjectStudyMinutes % 60)} minutes`
    
    
    studyGuide.push(
      {
        subject: subjects[i].subjectName,
        subjectStudyHours: subjectStudyHours,
        rank: subjects[i].rank
      } 
    ) 
    
    localStorage.setItem("studyGuide", JSON.stringify(studyGuide))
   }
   
   //console.log(studyGuide)
  
}  


function renderGuide(){
  const guideDisplay = document.getElementById("guideDisplay")
  let studyGuide = localStorage.getItem("studyGuide")
  studyGuide = JSON.parse(studyGuide)
  let subjects = JSON.parse(localStorage.getItem("subjects")) 
  const stats = JSON.parse(localStorage.getItem("stats"))

  
  for (let i = 0; i < studyGuide.length; i++) {
    const guide = studyGuide[i]
    const subject = subjects[i]
    const guideCard = document.createElement("div")
    guideCard.classList = "guideCard"

    guideCard.innerHTML = `
      <h2>Subject: ${guide.subject}</h2>
      <h2>Current Grade: ${subject.subjectGrade}</h2>
      <h3>Subject strength: ${guide.rank}</h3>
      <h2>Target Grade(Specified by ${stats.fullName}): ${subject.targetGrade}</h2>
      <h2>Gap: ${subject.subjectGap}</h2>
      <p>Recommended study time: ${guide.subjectStudyHours}</p>
    `

    guideDisplay.appendChild(guideCard)
    
  }
  
}

displayToPage()
studyGuide()
renderGuide()