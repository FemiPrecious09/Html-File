
let calculator = '';

calculator +=
`<span class="show-calculate"></span>
<div class="content">
    <div class="numbers organise">
        <button class="number">1</button>
        <br>
        <button class="number">4</button>
         <br>
        <button class="number">7</button>
         <br>
        <button class="number">0</button>
         <br>
        <button class="number">clear</button>
    </div>
    <div class='numbers arrange'>
        <button class="number">2</button>
         <br>
        <button class="number">5</button>
         <br>
        <button class="number">8</button>
         <br>
        <button class="number">.</button>
        <br>
        <button class="number">Del</button>
    </div>
    <div class= 'numbers'>
        <button class="number">3</button>
         <br>
        <button class="number">6</button>
         <br>
         <button class="number">9</button>
          <br>
         <button class="number">=</button>
    </div>
    <div class="operations">
        <button 
        class="operation">+</button>
        <br>
        <button class="operation">-</button>
        <br>
        <button class="operation">*</button>
        <br>
        <button class="operation">/</button>
    </div>
</div>
`
document.querySelector('.js-container').innerHTML = calculator;


calculation ='';

    function NumberOne(){
        calculation+='1'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberTwo(){
        calculation+='2'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberThree(){
        calculation+='3'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberFour(){
        calculation+='4'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberFive(){
        calculation+='5'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberSix(){
        calculation+='6'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberSeven(){
        calculation+='7'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberEight(){
        calculation+='8'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberNine(){
        calculation+='9'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberZero(){
        calculation+='0'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function Add(){
        calculation+='+'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function Substract(){
        calculation+='-'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function Divide(){
        calculation+='/'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function Multiply(){
        calculation+='*'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }
    function NumberPoint(){
        calculation+='.'
        document.querySelector('.show-calculate').innerHTML = calculation;
    }function Delete(){
        calculation = del(calculation);
        document.querySelector('.show-calculate').innerHTML = calculation;
    }function Clear(){
        calculation=' '
        document.querySelector('.show-calculate').innerHTML = calculation;
    }function Evaluate(){
        calculation = eval(calculation);
        document.querySelector('.show-calculate').innerHTML = calculation;
    }

    document.body.addEventListener('keydown',(event)=>{
        console.log(event.key);
        if(event.key === '1'){
            NumberOne();
        }else if(event.key === '2'){
            NumberTwo();
        }else if(event.key === '3'){
            NumberThree();
        }else if(event.key === '4'){
            NumberFour();
        }else if(event.key === '5'){
            NumberFive();
        }else if(event.key === '6'){
            NumberSix();
        }    else if(event.key === '7'){
            NumberSeven();
        }else if(event.key === '8'){
            NumberEight();
        }else if(event.key === '9'){
            NumberNine();
        }else if(event.key === '0'){
            NumberZero();
        }else if(event.key === '.'){
            NumberPoint();
        }else if(event.key === '+'){
            Add();
        }else if(event.key === '-'){
           Substract();
        }else if(event.key === '/'){
            Divide();
        }else if(event.key === '*'){
            Multiply();
        }else if(event.key === '='){
           Evaluate();
        }else if(event.key === 'c'){
          Clear();
        }else if(event.key === 'Backspace'){
           Delete();
        }                      

    })
