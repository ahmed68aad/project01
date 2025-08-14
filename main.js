// get data

const url = "http://localhost:3000/Course"
async function getCourses(){
    const res =await fetch(url);
    const data =await res.json();
    return data;
}


// class

class Course {
    title;
    price;
    instructor;
    description;

    constructor(title,price,instructor,description){
        this.title=title;
        this.price=price;
        this.instructor=instructor;
        this.description=description;
    }
}



class courseUi {

    //add new course

     static async addNewCourse(){
        const courses =await getCourses();
         const tableBody= document.querySelector("tbody")
         for (let course of courses){
             const row = document.createElement("tr");
             row.innerHTML=`
             <td>${course.title}</td>
             <td>${course.price}</td>
             <td>${course.instructor}</td>
             <td>${course.description}</td>
             <td>
             <a href="#" class="btn btn-sm btn-danger" onclick="deleteCourse('${course.id}')">Delete</a> 
             </td>
             `
             tableBody.appendChild(row)
         }
     }


    //clear inputs

    static clearInputs(){
        document.querySelector("#title").value = ""
        document.querySelector ("#price").value = ""
        document.querySelector("#instructor").value = ""
        document.querySelector("#desc").value = ""
    }


    //show messages

    static showMessages(alertClassName,textMessage){
        const div = document.createElement("div");
        const section = document.querySelector(".form-section")
        const form = document.querySelector("form")
        div.className = `alert alert-${alertClassName}`
        div.appendChild(document.createTextNode(textMessage))
        section.insertBefore(div,form)
        setTimeout(() => {
            document.querySelector("div").remove()
        }, 3000);
    }
}




// instance new course

const form = document.querySelector("form");

form.addEventListener("submit",function(){

    const titleValue = document.getElementById("title").value;
    const priceValue = document.getElementById("price").value;
    const instructorValue = document.getElementById("instructor").value;
    const descripotionValue = document.getElementById("desc").value;

    if(titleValue=="" || priceValue == ""  || instructorValue=="" ||descripotionValue==""){
        courseUi.showMessages("danger" , "All Inputs Are Required")
    }

    else if (priceValue < 2000){
        courseUi.showMessages("warning","Price Must Be More Than 2000 L.E")
    }

    else{
        fetch(url,{
            method:"POST",
            body:JSON.stringify({
                title : titleValue,
                price : priceValue,
                instructor : instructorValue,
                description : descripotionValue
            }),
            headers : {"content-type" : "application/json  charset = utf-8" }
        })
        .then(() =>{ 
            {courseUi.showMessages("success" , "Course Added Successfully")}
        })
        .then(() => {
            const courses = new Course(titleValue,priceValue,instructorValue,descripotionValue);
            courseUi.addNewCourse(courses)
        })
        .catch((err) => console.log(err.message))
    }
})


// delete course

function deleteCourse(id){
    fetch(`${url}/${id}`,{
        method:"DELETE"
    })
    .then(()=> {courseUi.showMessages("success" , "Course Deleted Successfully")})
    .catch((err) => console.log(err.message))
}


document.addEventListener("DOMContentLoaded",courseUi.addNewCourse)