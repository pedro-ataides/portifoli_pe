function dark()
{
    if(check.checked){
    document.body.classList.add("dar")
    localStorage.setItem("modo","escuro")
   document.getElementById("sol").className = "lnr lnr-moon";

    }

    else{
        document.body.classList.remove("dar")
        localStorage.setItem("modo","claro")
        document.getElementById("sol").className = "lnr lnr-sun";

    }
}

addEventListener("DOMContentLoaded", ()=>{
let status = localStorage.getItem("modo")
if(status === "escuro"){
    check.checked = true
}
else{
    check.checked = false
}
dark()
}

)



let modal  = document.getElementById("c#")

function modc(){
modal.showModal()
modal.classList.add("modal")

}

let modal1  = document.getElementById("htm")

function modh(){
modal1.showModal()
modal1.classList.add("modal")

}

let modal2  = document.getElementById("jv")

function modj(){
modal2.showModal()
modal2.classList.add("modal")

}

let modal3  = document.getElementById("mys")

function modm(){
modal3.showModal()
modal3.classList.add("modal")

}


function fec(){
modal.close()
modal1.close()
modal2.close()
modal3.close()
}




    function mud(){
        document.getElementById("car").innerText="Ɛ:"
        document.getElementById("car1").innerText=";0"
                    }

    function mud1(){
    document.getElementById("car1").innerText=";3"
    document.getElementById("car").innerText="(^;"
     }


    function mud2(){
    document.getElementById("car").innerText="D;"
    document.getElementById("car1").innerText=";^P"
                                    
    }

    function mud3(){
    document.getElementById("car1").innerText="xD"
    document.getElementById("car").innerText="(;"
    }

                                                                    
    function mud4(){
    document.getElementById("car").innerText="[;"
    document.getElementById("car1").innerText=";D"
                                                        
    }


    function tra(){


        
    }

                

                    setTimeout(mud,4000)
                    setTimeout(mud1,4500)
                    setTimeout(mud2,5000)
                    setTimeout(mud3,5500)
                    setTimeout(mud4,6000)


function nom(){
let codigo = document.getElementById("nome").value
console.log(codigo)

}

function ema(){
let codigo = document.getElementById("Email").value
console.log(codigo)

}


function mensa(){
let codigo = document.getElementById("men").value
console.log(codigo)

}



 let form = document.getElementById('formContato');

  form.addEventListener('submit', function(event) {
    event.preventDefault(); 

   
    let nome = document.getElementById('nome').value.trim();
    let email = document.getElementById('Email').value.trim();
    let mensagem = document.getElementById('men').value.trim();

    
    if (nome === "") {
      alert("Por favor, preencha o campo Nome.");
      document.getElementById('nome').focus();
      return; 
    }

    if (email === "" || !email.includes("@")) {
      alert("Por favor, insira um e-mail válido.");
      document.getElementById('Email').focus();
      return;
    }

    if (mensagem === "") {
      alert("Por favor, escreva sua mensagem.");
      document.getElementById('men').focus();
      return;
    }


    alert("Mensagem enviada com sucesso!");


    form.reset();
    document.getElementById('nome').focus();
  });

  function copiarTexto() {
  const texto = "pedromcomatri@gmail.com";
  navigator.clipboard.writeText(texto)
    .then(() => {
      alert("Texto copiado para a área de transferência!");
    })
    .catch(err => {
      console.error("Erro ao copiar: ", err);
    });
}


  function copi() {
  const texto = "+55 31 8383-5810";
  navigator.clipboard.writeText(texto)
    .then(() => {
      alert("Texto copiado para a área de transferência!");
    })
    .catch(err => {
      console.error("Erro ao copiar: ", err);
    });
}

