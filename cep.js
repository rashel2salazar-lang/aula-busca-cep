// funçao principal


 function buscarCep(event){
    // ele preventDefault ele n permite ele atualizar a pagina atulizar a pagina cada click a pagina 
    event.preventDefault()
    let cep = document.getElementById("cep").value
 }
 document.getElementById("resultado").innerHTML="<p>Buscando <strong>CEP</strong></p>"
//funçao fetch ele cola do api 
 fetch("https://viacep.com.br/ws/" + cep + "/json/")