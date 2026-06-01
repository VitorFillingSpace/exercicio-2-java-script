alert("SEJA BEM-VINDO AO HOPPY HAPPY, O MELHOR PARQUE DE DIVERSÕES DO PAÍS!!!")
let altura = Number(prompt("Para poder navegar por nossas aventuras, é necessário que você possua a altura adequada. Digite sua altura abaixo:"))
let alturaNecessaria = 1.50

if(altura >= alturaNecessaria){
    alert(`É isso. ${altura} é mais que o suficiente para entrar em nossos brinquedos e se divertir muito!`)
    alert(`Divirta-se!`)
}else{
    alert(`hmmm, parece que ${altura} ainda não é o suficiente para nossos desafios...`)
    alert(`Boa sorte na próxima!`)
}