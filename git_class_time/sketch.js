function setup() {
    createCanvas(800, 600);
}

function draw() {
    background(220,0,0);
    
    fill("rgb(100,100,20)")
    for(let i=50;i<600;i+=50){
        for(let j=100;j<400; j+=100){
        circle(i,j,50);   
        }
    
    }
    
}
