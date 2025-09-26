function validateForm() {
    var fullName = document.getElementById('full-name').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('phone').value;
    var subject = document.getElementById('subject').value;
    var message = document.getElementById('message').value;

    if (fullName == "" || email == "" || phone == "" || subject == "" || message == "") {
        alert("All fields must be filled out before submitting the form.");
        return false;
    }
    return true;
}


let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
const detailButtons = document.querySelectorAll('.details-btn');

detailButtons.forEach(button => {
    button.addEventListener('click', () => {
        const projectItem = button.closest('.project-item');
        const details = projectItem.querySelector('.project-details');
        
        details.classList.toggle('show');

        if (details.classList.contains('show')) {
            button.textContent = 'Hide details';
        } else {
            button.textContent = 'More details';
        }
    });
});