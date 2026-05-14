function alterarTexto(texto){
    let paragrafo = document.getElementById("text1");
    paragrafo.innerHTML = texto;

    let volta = "Olá, jiujiteiros!"
    setTimeout(function(){
        paragrafo.innerHTML = volta;
    },3000)
}