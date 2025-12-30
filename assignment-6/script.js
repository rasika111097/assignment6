function calculateGrade(){
    var studentName = document.getElementById("studentname").value;
    var regNumber = document.getElementById("regnumber").value;
    var Tamil = parseFloat(document.getElementById("tamil").value);
    var English = parseFloat(document.getElementById("english").value);
    var Maths = parseFloat(document.getElementById("maths").value);
    var Science = parseFloat(document.getElementById("science").value);
    var Social = parseFloat(document.getElementById("social").value);
  

    var totalMarks = Tamil + English + Maths + Science + Social;


    var grade = calculateGrade(totalMarks);


     var resultsection = document.getElementById("resultsection");
    resultsection.innerHTML = '' ;
    resultsection.innerHTML += '<p><strong>Student Name:</strong> ' + studentName + '</p>';
    resultsection.innerHTML += '<p><strong>Registration Number:</strong> ' + regNumber + '</p>';
    resultsection.innerHTML += '<p><strong>Total Marks:</strong> ' + totalMarks + '</p>';
    resultsection.innerHTML += '<p><strong>Grade:</strong> ' + grade + '</p>';

}
function calculateGrade(totalMarks){
    {
        if(totalMarks>=80){
            return 'A+';
        }
        if(totalMarks>=70){
            return 'A';
        }
        if(totalMarks>=60){
            return 'B';
        }
        if(totalMarks>=50){
            return 'C';
        }
        if(totalMarks>=40){
            return 'D';
        }
        return 'F';
    }

}