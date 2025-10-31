function mudarCor(){
    //obter o elemento quadrado
    let quadrado = document.getElementById('quadrado') 

    //modificando elemento
    quadrado.style.backgroundColor = 'rgb(217, 173, 230)'
}

function mudarForma(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.borderRadius = '50%'
}

function voltar(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.backgroundImage= 'lightblue'
    quadrado.style.borderRadius = '0'
    quadrado.style.width = '300px'
    quadrado.style.transform = 'rotate(0deg)'
}

function diminuir(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.width = '100px'
}
function aumentar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.width = '500px'
}
function girar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.transform = 'rotate(40deg)'

}
function surpresa(){
    let quadrado = document.getElementById('quadrado')
}
function mudarCor(){
    //obter o elemento quadrado
    let quadrado = document.getElementById('quadrado') 

    //modificando elemento
    quadrado.style.backgroundColor = 'rgb(217, 173, 230)'
}

function mudarForma(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.borderRadius = '50%'
}

function voltar(){
    let quadrado = document.getElementById('quadrado')

    // Corrigido para desfazer corretamente as alterações
    quadrado.style.backgroundColor = 'lightblue' 
    quadrado.style.borderRadius = '0'
    quadrado.style.width = '300px'
    quadrado.style.transform = 'rotate(0deg)'
}

function diminuir(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.width = '100px'
}

function aumentar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.width = '500px'
}

function girar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.transform = 'rotate(40deg)' 
}

function mudarCor(){
    //obter o elemento quadrado
    let quadrado = document.getElementById('quadrado') 
    // Garante que o quadrado não está explodindo ao mudar cor
    quadrado.classList.remove('explode'); 

    //modificando elemento
    quadrado.style.backgroundColor = 'rgb(217, 173, 230)'
}

function mudarForma(){
    let quadrado = document.getElementById('quadrado')
    // Garante que o quadrado não está explodindo ao mudar forma
    quadrado.classList.remove('explode'); 

    quadrado.style.borderRadius = '50%'
}

function voltar(){
    let quadrado = document.getElementById('quadrado')
    
    // IMPORTANTE: Remove a classe de explosão para que o quadrado volte a aparecer
    quadrado.classList.remove('explode'); 

    // Restaura o estado original
    quadrado.style.backgroundColor = 'lightblue';
    quadrado.style.borderRadius = '0';
    quadrado.style.width = '300px';
    quadrado.style.transform = 'rotate(0deg)';
}

function diminuir(){
    let quadrado = document.getElementById('quadrado')
    quadrado.classList.remove('explode'); 
    quadrado.style.width = '100px'
}

function aumentar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.classList.remove('explode'); 
    quadrado.style.width = '500px'
}

function girar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.classList.remove('explode'); 
    quadrado.style.transform = 'rotate(60deg)'; 
}

// NOVA LÓGICA: Faz o quadrado explodir
function surpresa(){
    let quadrado = document.getElementById('quadrado')
    // Adiciona a classe que dispara a animação de explosão no CSS
    quadrado.classList.add('explode'); 
}

// Garante que o evento click do botão 'surpresa' chama a nova função surpresa()
document.addEventListener('DOMContentLoaded', () => {
    const botaoSurpresa = document.getElementById('surpresa');
    if (botaoSurpresa) {
        botaoSurpresa.addEventListener('click', surpresa);
    }
});

