class textBox{

    fill(text:string): void
    fill(text:string, locator:string): void


fill(text:string, locator?:string ){

if (locator)
{
    console.log(`textbox is located by ${locator} for ${text}`);
    
}
else
    console.log(`textbox is located by ${text}`);
    
}
}

let tB = new textBox()
tB.fill('textboxValue')
tB.fill('TextBox','GetbyRole')