
// need rows, cols + ... ?

// thinking numbers 

var rows = 0 
var cols = 0 
var cords = [] // i think i need to know where the origin is 

// loop? 

//loop.... 


// okay so the part im wondering is -> how to make the lines 

//i need to put spaces by a specific amount, 

// then i can do math form that.... 


/*
// i think i dont need a for loop, i just need to add a certain amount of things to the array 
like for example arrays/

i need to make the row, but wondering where? scope... 
*/

// i solved x axis so i only need to worry about the y axis, im gonna just for loop it 
// for (var i = 0; i < test_cords[1]; ++i) {
// but yea no other for loop lol 
// i dont think we need the outer for loop 
// if [4,4], then -> row[4], which would be 5? so maybe... -1?

// xDDDD

// then maybe here we can do all our empty space math?

// okay so right -> set the dot for each row 


// current bug : no Y axis 

// how do you think i would put lines on this? 
\
 \
  \ 
//// stay tuned for pt.3

var map = [] 
var grid = 15
var rand = Math.round(Math.random() * 10)

var test_cords = [Math.round(Math.random() * rand),Math.round(Math.random() * rand)]
var row = []
// i should really make this a better array 
row[test_cords[0]] = '.'

console.log(test_cords) // 
// designing Y axis
// to fill the front


// we should go to the point, and not over it 
for (var i = 0; i < test_cords[0]; ++ i) {
row[i] = ' ' // here
} 

// to fill the other side
// it's be cause we dont over write here / we never reach 10 
// but then also for the same reason 

for (var i = test_cords[0] + 1; i < grid; ++ i) { // just hard coding 10x10 for now  could be grid L or sumn.. 
row[i] = ' ' // and here
}

row.forEach(r => { // just hard coding 10x10 for now  could be grid L or sumn.. 
// could remember if joined earlir or not, 
//ill do it later 
// that mighgt b it 
// js lookin 
// thinkn....
map.push(row.join('')) // im not using the join. that's the problem, i should be using the join to add the space sin stead of adding the spaces manually / by hand 
})
// after that, it wwas basically finding the right alignment of variables, and what occurred to me was 
// wow... okaty, so i blanked  stared for a while, '
// then when i came back to it i saw the problem, real obvious
// wanna see it go real fast?
// ROFL
// i dont remember how to populate arrays im gonna just wing it 
// Just broke. DOnt know what else to tell you. It's works now.
var x = []

// this is so embarrasing i can only use for loops Dx
// i dont ever remember how to use other stuff without docs...

for (var i = 0; i < grid; ++ i){
  x.push('.')
}
map[test_cords[0]] = x.join('') // there. // maybe? 
// we're over writing

// gonna just join this i guess 
// lets just print every row 

// !!!!!!!!!

//need new lines







// i only have to build the row once, then populate it UNTIL, i reach the X axis, then X axis,
// so i can even buiild that right now


// img onna do this at some point 
// we have to do this N times depending on grid size
// in test case its 10x10 so ten times 


// close enough 
// now for the vertical 

// then why not just replace the coord line here

// first bug, we never populate cords

/*
output should be:
// 10 x 10 grid
_,_,_,_.,_,_,_,_,_,
// you get the idea

// IVE BEEN TRYING TO FIGHT WITH THE GD SCREEEN!!!!!! 
// I cant getit back how it was Dx lmaoo... 
// it/s w.e, it looks like we got some output


but im trying to see it as on the screen / as a string 

_,_,_,_.,_,_,_,_,_,
i need to know how many spaces i have to put before the period and after 
minus (10 - coord) then because if i get 6, then my coord should have been 4
_,_,_,_.,_,_,_,_,_,
.,.,.,.,...........,_,_,_,_,
_,_,_,_.,_,_,_,_,_,
_,_,_,_.,_,_,_,_,_,
_,_,_,_.,_,_,_,_,_,
_,_,_,_.,_,_,_,_,_,
_,_,_,_.,_,_,_,_,_,
_,_,_,_.,_,_,_,_,_,
_,_,_,_.,_,_,_,_,_,
*/
document.body.innerHTML = ''
document.body.style.background = '#000'
document.body.style.color = '#fff'

var pre = document.createElement('pre')

// check thato ut 

map.forEach(row =>{
pre.innerHTML += row + '\n'
})

document.body.appendChild(pre)

var beep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

        
 async function r(str){


    var indexes = Array.from(Array(str.length).keys())
    
        var shuffled_string = [] 
        
    
    while (indexes.length >= 1) {

console.clear();


       // let randomIndex = indexes.length - 1
      let randomIndex = Math.floor(Math.random() * indexes.length);  
        let charIndex = indexes[randomIndex] 
        
        shuffled_string[charIndex] =  str[charIndex]
   

                console.log(shuffled_string.join(''))
        indexes.splice(randomIndex,1)
            await beep(5)
    }
}

r(document.querySelectorAll('pre')[0].innerText)





// okay time to put it on the screen 

// odda tab 

// wanna stick around for part 2? where i make this origin move around the center? stay tuned. 
