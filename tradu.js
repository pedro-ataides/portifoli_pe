let idiomaAtual = localStorage.getItem("idioma") || "pt"; 

document.addEventListener("DOMContentLoaded", () => {

  if (idiomaAtual === "en") {
    traduzirParaIngles();
    document.querySelector(".trat").textContent = "EN-US";
  } else {
    document.querySelector(".trat").textContent = "PT-BR";
  }
});


document.querySelector(".tra").addEventListener("click", () => {
  if (idiomaAtual === "pt") {
    traduzirParaIngles();
    idiomaAtual = "en";
    localStorage.setItem("idioma", "en"); 
    document.querySelector(".trat").textContent = "EN-US";
  } else {
    traduzirParaPortugues();
    idiomaAtual = "pt";
    localStorage.setItem("idioma", "pt"); 
    document.querySelector(".trat").textContent = "PT-BR";
  }
});

function traduzirParaIngles() {
  // INICIO
  document.querySelectorAll(".lis")[0].textContent = "Home";
  document.querySelectorAll(".lis")[1].textContent = "About";
  document.querySelectorAll(".lis")[2].textContent = "Skills";
  document.querySelectorAll(".lis")[3].textContent = "Contact";
  document.querySelectorAll(".lis")[4].textContent = "Projects";


  document.getElementById("opi").textContent = "Hi I am";
  document.getElementById("pol").textContent = "SOFTWARE";
  document.getElementById("iop").textContent = "Pedro";
  document.getElementById("poi").textContent = "Ataides";
  document.getElementById("lois").textContent = "v";
  document.getElementById("loit").textContent = "l";
  document.getElementById("lott").textContent = "o";
  document.getElementById("loiz").textContent = "p";
  document.getElementById("lozz").textContent = "e";
  document.getElementById("loia").textContent = "r";
  document.getElementById("loaa").textContent = "";
  document.getElementById("loib").textContent = "";
  document.getElementById("lobb").textContent = "";
 document.getElementById("locc").textContent = "";
  document.getElementById("loid").textContent = "o";
    document.getElementById("lodd").textContent = "f";

   /* sobre mim*/ 

  document.querySelector(".sobms").textContent = "Who Am I";
  document.querySelector(".sobmt").innerHTML = `
  My name is Pedro Ataides, and I am a student at Colégio Cotemig – Barroca Unit,
  where I am developing my skills in technology and programming. I have a strong interest
  in system development and enjoy learning new languages and tools that help me create efficient solutions. <br>
  I have knowledge in C#, HTML, and JavaScript, as well as experience with the MySQL database.
  I am always looking to improve my technical skills and gain new experiences that contribute
  to my professional growth. I am a dedicated, curious, and committed person, always seeking challenges
  that allow me to evolve as a developer.`;

 /* minhas habilidades*/ 
  document.querySelectorAll(".sobms")[1].textContent = "My Skills";
  
 /* meus projetos*/ 
  document.querySelectorAll(".sobms")[2].textContent = "My Projects";
  const textos = document.querySelectorAll("#ex");

  textos[0].innerHTML = `This project features a photo gallery built with HTML and CSS,
  using Display Grid and Flex to create a modern, responsive, and well-organized layout. 
  Display Grid defines the main structure, while Flex adjusts positioning and spacing, 
  ensuring a clean look on any screen.`;

  textos[1].innerHTML = `In this project, I present a real estate and architecture website,
  developed using HTML and CSS. The goal was to showcase my ability to build clean,
  visually appealing layouts.`;

  textos[2].innerHTML = `This project is an e-commerce website for musical instruments,
  built with HTML and CSS. The objective was to demonstrate skills in web design and layout organization,
  creating a clean, responsive, and functional user experience.`;

 /* modais*/ 
  document.querySelector("#c\\# h1").textContent = "C#";
  document.querySelector("#c\\# p.text21").textContent =
    "C# is a programming language developed by Microsoft, widely used for desktop, web, and game development with Unity. It’s known for being powerful, modern, and easy to understand. Its main features include object orientation, .NET Framework integration, and support for building robust and secure systems.";

  document.querySelector("#htm h1").textContent = "HTML";
  document.querySelector("#htm p.text21").innerHTML =
    "HTML (HyperText Markup Language) is the foundation of the web. It defines the structure of a page, organizing titles, paragraphs, images, and links. With HTML, you create the basic structure that will later be styled with CSS and made dynamic with JavaScript.";

  document.querySelector("#jv h1").textContent = "JavaScript";
  document.querySelector("#jv p.text21").textContent =
    "JavaScript is a programming language for interactive web development. It enables dynamic effects such as animations, form validation, and real-time updates without reloading the page. It is also used for backend development with Node.js, making it essential for modern web development.";

  document.querySelector("#mys h1").textContent = "MySQL";
  document.querySelector("#mys p.text21").textContent =
    "MySQL is a relational database management system. It allows you to store, organize, and query information efficiently. It is widely used in websites and applications to manage data such as users, products, or services, featuring SQL support, data security, and high performance.";


 /* contato*/ 

document.getElementById("cont").textContent = "My Contacts";
document.getElementById("contt").textContent = "Contact form";
document.getElementById("nome").placeholder = "Name :";
document.getElementById("men").placeholder = "Type your message :"
document.getElementById("butt").textContent = "Send"
document.getElementById("blog").textContent = "Social midias"
document.getElementById("tel").textContent = "Phone number"
}

function traduzirParaPortugues() {
  location.reload();

}
