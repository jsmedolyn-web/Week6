class BasePage{
    findElement(){
        console.log('Element found in base page');
        
    }
    clickElement(){
        console.log('Element clicked in base page');
        
    }
    enterText(){
        console.log('Text is entered');
        
    }
    performCommonTasks(){
        console.log('common tasks performed in BasePage Class');
        
    }
}
class loginPage extends BasePage{
    
    performCommonTasks() {
    super.performCommonTasks()    
    console.log('common tasks in login page is done in subclass');
        
    }
}
let bP = new BasePage()
let lp = new loginPage()


bP.enterText()
lp.findElement()
lp.performCommonTasks()