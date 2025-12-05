function changeColor(){
    Button2 = document.querySelector('.design2')
    Button3 = document.querySelector('.design3')
    Button = document.querySelector('.design')

    if(!(Button.classList.contains('change'))){
        Button.classList.add('change')
        Button2.classList.remove('change2')
        Button3.classList.remove('change3')           
    }else if(Button.classList.contains('change')){
        Button.classList.remove('change')
    }   
}

function changeColor2(){
    Button2 = document.querySelector('.design2')
    Button3 = document.querySelector('.design3')
    Button = document.querySelector('.design')

    if(!(Button2.classList.contains('change2'))){
        Button2.classList.add('change2')
        Button3.classList.remove('change3')
        Button.classList.remove('change')  
    }else if(Button2.classList.contains('change2')){
        Button2.classList.remove('change2')
    }   
}

function changeColor3(){
    Button2 = document.querySelector('.design2')
    Button = document.querySelector('.design')
    Button3 = document.querySelector('.design3')


    if(!(Button3.classList.contains('change3'))){
        Button3.classList.add('change3')
        Button.classList.remove('change')
        Button2.classList.remove('change2')  
    }else if(Button3.classList.contains('change3')){
        Button3.classList.remove('change3')
    }   
}
YesButton = document.querySelector('.Yes-button')
NoButton = document.querySelector('.No-button')
MaybeButton = document.querySelector('.Maybe-button')

YesButton.addEventListener('click',()=>{
    changeColor();
})

NoButton.addEventListener('click',()=>{
    changeColor2();
})

MaybeButton.addEventListener('click',()=>{
    changeColor3();
})