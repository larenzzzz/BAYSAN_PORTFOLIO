// Simple interactive button in the Contact section
const helloBtn = document.getElementById('helloBtn');
const greetingMessage = document.getElementById('greetingMessage');

helloBtn.addEventListener('click', function() {
    greetingMessage.textContent = "Thanks for visiting my portfolio! Feel free to email me anytime.";
});
