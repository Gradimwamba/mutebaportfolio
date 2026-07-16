/* Révèle les contenus à l’entrée dans la fenêtre, sans dépendance externe. */
export function initReveals()
{const elements=document.querySelectorAll('.reveal');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced||!('IntersectionObserver'in window)){elements.forEach(el=>el.classList.add('is-visible'));return}const observer=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add('is-visible');observer.unobserve(target)}}),{threshold:.12});elements.forEach(el=>observer.observe(el));}
