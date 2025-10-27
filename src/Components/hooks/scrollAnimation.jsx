import { useEffect } from "react";

export function useScrollAnimation(sectionId, targetClass, activeClass) {
  useEffect(() => {
    function handleScroll() {
      const section = document.getElementById(sectionId);
      if (!section) return;

      const scroll = window.scrollY;
      const top = section.offsetTop - 600;
      const bottom = top + section.offsetHeight;
      const targets = document.querySelectorAll(targetClass);

      if (scroll >= top && scroll <= bottom) {
        targets.forEach(el => el.classList.add(activeClass));
        console.log(activeClass)
      } else {
        targets.forEach(el => el.classList.remove(activeClass));
      }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionId, targetClass, activeClass]);
}
