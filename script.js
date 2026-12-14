// Highlights a project box when tapped on phones
document.querySelectorAll('.box').forEach(function (box) {
  box.addEventListener('click', function () { box.focus(); });
});
