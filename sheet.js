// Optional JavaScript for smooth fade-out
document.querySelector('.enter-btn').addEventListener('click', function(e) {
    e.preventDefault();
    document.body.classList.add('fade-out');
    setTimeout(() => {
      window.location.href = this.href;
    }, 400);
  });
  