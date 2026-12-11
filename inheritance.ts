class webComponent{

    selector : string

    constructor(selector: string){

        this.selector = selector //initializing the property
    }

    click(){
        console.log(`click action on parent class is ${this.selector} `);
    }

    focus(){
        console.log(`Focus on ${this.selector} `);    
    }
}

class Button extends webComponent{
    click(){
        super.click()
        console.log('click action on Child class button is done');
        
    }
    }
class TextInput extends webComponent{

    value : string = ''

    entertext(text:string){
        this.value = text
        console.log(`${this.value} is entered`);
        
    }
}
function testComponents(){

    const button = new Button('click')
    const textinput = new TextInput('username')
    button.click()
    button.focus()
    textinput.entertext('Sheeba')

    
}

testComponents();


