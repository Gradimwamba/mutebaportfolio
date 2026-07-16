/* Point d’entrée : initialise les modules indépendants du portfolio. */
import { initNavigation } from './navigation.js';
import { initReveals } from './animation.js';
import { initCounters } from './counter.js';
import { initContactForm } from './filter.js';
document.addEventListener('DOMContentLoaded',()=>{initNavigation();initReveals();initCounters();initContactForm();document.getElementById('year').textContent=new Date().getFullYear();window.addEventListener('load',()=>document.querySelector('.page-loader')?.classList.add('is-hidden'),{once:true});});
