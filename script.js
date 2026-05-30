
function sendMessage(){
    let name = document.getElementById("userName").value;
    let email = document.getElementById("userEmail").value;

    if(name == "" || email == ""){
        document.getElementById("contactOutput").innerHTML = 
        "Please fill all fields! ❌";
        return;
    }

    document.getElementById("contactOutput").innerHTML = 
    "Thanks " + name + "! I'll reach you at " + email + " 😄✅";
}


document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        let target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
// Typing animation
let text = "Sebin Sebastian";
let index = 0;

function typeWriter(){
    if(index < text.length){
        document.getElementById("myname").innerHTML += text[index];
        index++;
        setTimeout(typeWriter, 100);  // 100ms between each letter
    }
}

// Clear name first, then type it
document.getElementById("myname").innerHTML = "";
typeWriter();