function buscarCarros() {
    fetch("http://10.92.199.13:3000/carros")
        .then((res) => res.json())
        .then((data) => {


            //div onde os carros vão ficar
            let divContainer = document.getElementById("carros")

            data.forEach(carro => {

                let card = document.createElement("div")

                card.innerHTML = `
                <div> 
                <img src="${carro.imagem}"/>
                <h1>${carro.nome}</h1>
                <p class = "peixe" ><strong>Preço:</strong> ${carro.preco}</p>
                <button class = "btncarro" > Comprar </button>
                <div/>
                `

                divContainer.append(card)




            });
        })

}

buscarCarros()


function buscarMotos() {
    fetch("http://10.92.199.13:3000/motos")
        .then((res) => res.json())
        .then((data) => {


            //div onde os carros vão ficar
            let divContainer1 = document.getElementById("motos")

            data.forEach(moto => {

                let card = document.createElement("div")

                card.innerHTML = `
                <div> 
                <img src="${moto.imagem}"/>
                <h1>${moto.nome}</h1>
                <p class = "peixe" ><strong>Preço:</strong> ${moto.preco}</p>
                <button class = "btncarro"> Comprar </button>
            
                <div/>
                `

                divContainer1.append(card)


            });

        })
}

buscarMotos()


function mostrarVendedores() {
    fetch("http://10.92.199.13:3000/vendedores")
        .then((resp) => resp.json())
        .then((data) => {

            let div = document.getElementById("vendedores")

            data.forEach(vendedores => {

                let cardsVendedores = document.createElement("div")

                cardsVendedores.innerHTML = `
            <div class ="cardVendedores">
                <img src ="${vendedores.imagem}" />
                <p class= "nomes">${vendedores.nome} </p>
            </div>
            `

                div.append(cardsVendedores)

            });

        });

}

mostrarVendedores()

