var tbody=document.querySelector("tbody");
var submit=document.querySelector(".submitBtn");
var inputName=document.querySelector(".inputName");
var inputUrl=document.querySelector(".inputUrl");
var bookName='';
var bookUrl='';
var count=0;
var all=JSON.parse(localStorage.getItem("all")) || [];
var layer=document.querySelector(".layer");
var close=document.querySelector(".close");

displayAll();
 inputUrl.addEventListener('blur',function(){
        validateInput(this)
    })
 inputName.addEventListener('blur',function(){
        validateInput(this)
    })

close.addEventListener("click",function(){
    layer.classList.add("d-none")
})

    function validateInput(element){
        var regex={
            bookName:/^.{3,}$/,
            bookUrl:/^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)?((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)?(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/
        }
        if(!regex[element.id].test(element.value)){
             
element.classList.remove("is-valid")
element.classList.add("is-invalid")
return false;
    }
    else{
     
        element.classList.add("is-valid")
element.classList.remove("is-invalid")
return true;
    }
 }
    

submit.addEventListener('click',function(){
    let nameValid = validateInput(inputName);
    let urlValid = validateInput(inputUrl);

   
 if (!nameValid || !urlValid){
      layer.classList.remove('d-none');
    return;
 }
    var book={
    bookName: inputName.value ,
    bookUrl: inputUrl.value 
 };
 
   all.push(book);
   localStorage.setItem("all",JSON.stringify(all));

   displayLastBook(book);
   inputName.value='';
   inputUrl.value='';

})


function displayAll(){
    var container='';
    for(var i=0;i<all.length;i++){
        container+=`
        <tr class="info" >
            <td class="index">${i+1 }</td>
            <td class="name">${all[i].bookName}</td>
            <td><a class="visitLink" href="${all[i].bookUrl}"><button class="rounded visitBtn"><i class="fa-solid fa-eye pe-2"></i> Visit</button></a></td>
            <td ><button onclick="deleteBook(${i})" class="rounded deleteBtn"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
        </tr>
        
        
        `

    }
tbody.innerHTML=container;
}

function displayLastBook(lastBook){
var row =`
     <tr class="info" >
            <td class="index">${all.length }</td>
            <td class="name">${lastBook.bookName}</td>
            <td><a class="visitLink" href="${lastBook.bookUrl}"><button class="rounded visitBtn"><i class="fa-solid fa-eye pe-2"></i> Visit</button></a></td>
            <td ><button onclick="deleteBook(${all.length -1})" class="rounded deleteBtn"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
        </tr>
    `;
       tbody.innerHTML+=row;
}

function deleteBook(index){
    all.splice(index,1);
    localStorage.setItem("all",JSON.stringify(all));

    displayAll();


}