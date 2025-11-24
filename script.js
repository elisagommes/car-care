function buscarCarros() {
    fetch("http://10.92.199.53:3000/carros")
        .then((res) => res.json())
        .then((data) => {


            //div onde os carros vão ficar
            let divContainer = document.getElementById("carros")

            data.forEach(carro => {
                
                let card = document.createElement(div)

                card.innerHTML = `
                div
                
                `
                
            });
    
                

            </div>
                 
        })
}

function buscarMotos() {
   fetch("http://10.92.199.53:3000/motos")
        .then((res) => res.json())
        .then((data) => {
            document.getElementById("motos").innerHTML = `
            <div>
                <img src="${data.imagem}"/>
                <h1>${data.nome}</h1>
                <p><strong>Nome:</strong> ${data.nome}</p>
                <p><strong>Preço:</strong> ${data.preço}</p>
                

            </div>
                 `
        })
}

