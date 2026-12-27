document.querySelectorAll(".resource-link").forEach((link, index) => {
  link.style.animation = `reveal 500ms ease-out ${180 + index * 90}ms both`;
});
