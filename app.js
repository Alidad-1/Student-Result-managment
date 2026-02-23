var saveBtn = document.getElementById('Save');
var displayArea = document.querySelector('.displayArea');
var NameInputValidation = document.getElementById('nameValidation'); 

var searchInput = document.getElementById('Searche'); 

var mainArrr = [];

saveBtn.addEventListener('click', function() {
    var studentName = document.getElementById('student_name').value;
    var studentMarks = document.getElementById('student_marks').value;

    if (studentName === "" || studentMarks === "" || isNaN(studentMarks)) {
        NameInputValidation.innerHTML = `<p style="color:orange;">Please Enter a valid name and Marks</p>`;
        return; 
    }

    NameInputValidation.innerHTML = "";
    
    var marksNum = Number(studentMarks);
    var status = (marksNum >= 50) ? "Pass" : "Fail";

    var studentObj = {
        Name: studentName,
        marks: marksNum,
        status: status
    };

    mainArrr.push(studentObj);
    renderList(mainArrr); 

    document.getElementById('student_name').value = "";
    document.getElementById('student_marks').value = "";
});

function renderList(ArrayToDisplay) {
    displayArea.innerHTML = "";
    for (var i = 0; i < ArrayToDisplay.length; i++) {
        var color = (ArrayToDisplay[i].status === "Pass") ? "green" : "red";
        
        displayArea.innerHTML += `
        <div style="color:${color}; border-bottom: 1px solid #ccc; padding: 10px; margin:5px;">
            <strong>${ArrayToDisplay[i].Name}</strong> - Marks: ${ArrayToDisplay[i].marks} - <strong>${ArrayToDisplay[i].status}</strong>
        </div>`;
    }
}

searchInput.addEventListener("input", function() {
    var find = searchInput.value.toLowerCase(); 
    var filterResult = [];


    for (var i = 0; i < mainArrr.length; i++) {
        var currentName = mainArrr[i].Name.toLowerCase();
        
        
        if (currentName.indexOf(find) !== -1) {
            filterResult.push(mainArrr[i]);
        }
    }

  
    renderList(filterResult);
});