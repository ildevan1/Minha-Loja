/* CONFIGURAÇÃO */

const whatsapp = "5599999999999"

const produtos = [

{
nome:"Camisa Premium",
preco:79,
imagem:"https://via.placeholder.com/300"
},

{
nome:"Tênis Esportivo",
preco:199,
imagem:"https://via.placeholder.com/300"
},

{
nome:"Relógio Digital",
preco:149,
imagem:"https://via.placeholder.com/300"
},

{
nome:"Mochila Moderna",
preco:120,
imagem:"https://via.placeholder.com/300"
}

]

/* SISTEMA DA LOJA */

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || []

function carregarProdutos(){

let lista = document.getElementById("listaProdutos")

lista.innerHTML=""

produtos.forEach((p,i)=>{

lista.innerHTML += `

<div class="produto">

<img src="${p.imagem}">

<h3>${p.nome}</h3>

<div class="preco">R$ ${p.preco}</div>

<button onclick="addCarrinho(${i})">
Adicionar
</button>

</div>

`

})

}

function addCarrinho(i){

carrinho.push(produtos[i])

localStorage.setItem("carrinho",JSON.stringify(carrinho))

atualizarCarrinho()

}

function atualizarCarrinho(){

let lista = document.getElementById("itensCarrinho")

lista.innerHTML=""

let total=0

let mensagem="Olá, quero comprar:%0A"

carrinho.forEach(p=>{

total+=p.preco

lista.innerHTML += `<p>${p.nome} - R$${p.preco}</p>`

mensagem += `${p.nome} - R$${p.preco}%0A`

})

mensagem += `Total: R$${total}`

document.getElementById("contador").innerText = carrinho.length

document.getElementById("total").innerText = "Total: R$"+total

document.getElementById("finalizar").href =
`https://wa.me/${whatsapp}?text=${mensagem}`

}

function abrirCarrinho(){

let c = document.getElementById("carrinho")

if(c.style.right=="0px")
c.style.right="-350px"
else
c.style.right="0px"

}

document.getElementById("busca").addEventListener("input",function(){

let termo=this.value.toLowerCase()

let cards=document.querySelectorAll(".produto")

cards.forEach(card=>{

let nome=card.innerText.toLowerCase()

card.style.display=nome.includes(termo)?"block":"none"

})

})

carregarProdutos()
atualizarCarrinho()