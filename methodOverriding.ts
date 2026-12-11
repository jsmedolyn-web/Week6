class BrowserForOverriding{

    browserVersion(){
        console.log('Parent class browser version is updated');
        
    }
}
class chromeForOverrriding extends BrowserForOverriding{
    browserversion(){
        console.log('Child Class browser version is updated');
        
    }
}

let ObjOR = new chromeForOverrriding()
ObjOR.browserversion()

/* Output

Child Class browser version is updated
*/