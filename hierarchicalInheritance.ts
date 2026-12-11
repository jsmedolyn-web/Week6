class Browser{

    browserType(){
        console.log('BrowserType is accessed');
        
    }
    browserVersion(){
        console.log('Browser Version is updated');
        
    }
}
class chrome extends Browser{
    
    launchBrowser(){
        console.log('Chrome browser is launched');
        
    }
}
class Edge extends Browser{

    launchBroswer(){
        console.log('Edge browser is launched');
        
    }
}

const objt1 = new chrome()
const objt2 = new Edge()
objt1.launchBrowser()
objt2.launchBroswer()
const mainObj = new Browser()
mainObj.browserType()
mainObj.browserVersion()

/* Output:
Chrome browser is launched
Edge browser is launched
BrowserType is accessed
Browser Version is updated */