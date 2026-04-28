//console.log("Funcionou!!")

/*
 Variáveis
    Um espaço de memória que você reserva
    e pode guardar o que quiser lá dentro

  3 Formas de criar variáveis
  
    - var / Jeito antigo (Não use!)
    - let --> você pode alterar o valor depois
    - const --> constante 
----------------------------------------------
    exemplos:

const num01 = 100
const num02 = 300

const numtotal = num01 + num02

console.log(numtotal)
*/

/*
    Funções
        Um trecho de código que só é executado,
        quando é chamado.
  ----------------------------------------
  exemplo:
  
const timao = "Cor"
const porco = "Pal"
const num1 = "100"
const num2 = "200"

//console.log(porco)

function soma() {
    const somatoria = num1 + num2
    console.log(somatoria)
}

console.log(timao)
soma()
*/

/*
function cliqueiNoBotao() {
    alert("Cliquei no botão")
}
*/


const form = document.querySelector(".formulario-fale-conosco")
const mascara = document.querySelector(".mascara-formulario")


function mostrarForm() {
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    mascara.style.visibility = "visible"
    //console.log(form)
    //alert("OK...OK!")
}

function fecharFormeEmascara() {
    form.style.left = "-300px"
    form.style.transform = "translateX(0)"
    mascara.style.visibility = "hidden"

}
/*
if (form) {
    console.log(form);
} else {
    console.log("Elemento não encontrado!");
}
*/
