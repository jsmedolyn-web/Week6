class LoginTest{

    public BrowserName = 'Chrome'
    private Password = 'admin123'
    protected UserName = 'tester'

public openApplication(){
    console.log(`Application has been opened successfully ${this.BrowserName}`);
    }

public login(){
    console.log(`Username ${this.UserName} is logged in with password ${this.Password}`);
    
}

}
const obj1 = new LoginTest
obj1.openApplication()
obj1.login()

