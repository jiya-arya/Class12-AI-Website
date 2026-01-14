// Toggle FAQ answers
// document.querySelectorAll('.faq-item').forEach(item => {
//    item.querySelector('.faq-question').addEventListener('click', () => {
//        item.classList.toggle('active');
//    });
// });
// Toggle FAQ answers
document.querySelectorAll('.faq-item').forEach(item => {
   item.querySelector('.faq-question').addEventListener('click', () => {
       item.classList.toggle('active'); // Toggle active class for icon rotation
   });
});
