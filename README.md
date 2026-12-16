PAGE- https://anishkumal-code.github.io/FullStackAssignment/

CET138 Full Stack Development ePortfolio
ePortfolio for CET138 Full Stack Development, Assignment 1. It is a static website with five sections, each with a working demo and an explanation of how the demo works.
	
Name	Anish Kumal
Student ID	250970552
College	ISMT College
Course	BSc IT
Module tutor	Rupak Sir
Contact	anishkumal1000@gmail.com
Sections
#	Page	Demo
1	`fullstack.html`: What is full stack development?	Interactive request simulator (front end, back end, database)
2	`html.html`: HTML	`demos/html-demo.html`: semantic page, table, figure, validated form
3	`css.html`: CSS	`demos/css-demo.html`: Flexbox, Grid, variables, dark mode, animation, media query
4	`bootstrap.html`: Bootstrap framework	`demos/bootstrap-demo.html`: grid, navbar, accordion, modal, toast, form validation
5	`javascript.html`: JavaScript	`demos/js-demo.html`: task manager, counter, tip calculator, array methods, async Promise
Run it locally
No build step or install is needed.
Clone or download this repository.
Open `index.html` in a browser.
Optionally, serve it with a local server:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
Publish with GitHub Pages
Push the contents of this folder to a GitHub repository.
Go to Settings > Pages.
Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, then save.
The site will be available at `https://<username>.github.io/<repository>/`.
Project structure
```
.
├── index.html            Home and about page
├── fullstack.html        Section 1
├── html.html             Section 2
├── css.html              Section 3
├── bootstrap.html        Section 4
├── javascript.html       Section 5
├── css/style.css         Shared portfolio styles
├── js/main.js            Navigation toggle and request simulator
├── demos/                Standalone demo pages
└── vendor/bootstrap/     Bootstrap 5.3.3 (stored locally, works offline)
```
Technologies
HTML5, CSS3, vanilla JavaScript (ES6+)
Bootstrap 5.3.3 (local copy, MIT licence)
Notes on data
There is no back end or database. The only stored data is the task list in the JavaScript demo, which uses the browser's `localStorage` and never leaves the user's device. Forms do not submit anywhere.
Licence
Bootstrap is licensed under the MIT licence by its authors. The rest of the content was created for university coursework.
