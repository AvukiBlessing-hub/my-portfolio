// script.js

// Grab all elements with the .animate class
const animatedElements = document.querySelectorAll('.animate');

// Create an Intersection Observer to detect when items enter the viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add 'in-view' class to trigger the CSS animation
      entry.target.classList.add('in-view');
      // Stop observing once it's animated
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 }); // 20% of the element must be visible

// Observe each .animate element
animatedElements.forEach(el => observer.observe(el));
