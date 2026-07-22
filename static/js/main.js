// Global JS for LungSeg app (e.g. smooth scroll, form feedback)
document.addEventListener('DOMContentLoaded', function () {
    // Optional: add loading state on form submit
    var form = document.getElementById('predict-form');
    if (form) {
        form.addEventListener('submit', function () {
            var btn = document.getElementById('submit-btn');
            if (btn) {
                btn.disabled = true;
                btn.textContent = 'Processing…';
            }
        });
    }
});
