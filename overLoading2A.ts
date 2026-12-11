class APIClient{

    sendRequest(endPoint: string) : void
    sendRequest(endPoint: string, requestBody: String, requestStatus: string) : void

    sendRequest(endPoint: string, requestBody?: String, requestStatus?: string){

        if(requestBody === undefined){
            console.log(`${endPoint} is reached`);
        }
        
        else{
            console.log(`${endPoint}, ${requestBody} and ${requestStatus} are displayed`);
        }

    }
}

let api = new APIClient()
api.sendRequest('endPoint', 'HelloWorld', 'True')
api.sendRequest('endPoint')

