
// Open-Closed Principle
//open for extension and closed for modification

//bad

class AreaCalculator{

    calculateArea(shape){
        
        if(shape === "Circle"){
            //logic of circle
        }else if(shape === "Traingle"){
            //logic
        }

        /*
        if i wanted to add Square shape logic i should not
        modify it , i should extend it
        */ 
    }
}

//good
class AreaCalculator{

    calculateArea(type){
        type.calculateArea();
    }
}

class Shape{
    calculateArea(){};
}

class Circle extends Shape{
    calculateArea(){}
}
class Triangle extends Shape{
    calculateArea(){}
}
class Square extends Shape{
    calculateArea(){}
}

/* if i wanted to add some shapes i will extend one more class 
this is called open of extension 
*/


let aCal = new AreaCalculator();

