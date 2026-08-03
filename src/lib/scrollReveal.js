/**
 * @param {HTMLElement} node
 * @param {{ delay?: number }} options
 */

export function scrollReveal(node, options = {}) {
  const delay = options.delay || 0;

  node.style.opacity = "0";
  node.style.transform = "translateY(50px)";
  node.style.transition = `opacity 1.4s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}ms, transform 1.4s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}ms`;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.style.opacity = "1";
          node.style.transform = "translateY(0)";
          observer.unobserve(node);
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    },
  };
}