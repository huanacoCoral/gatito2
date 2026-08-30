import { inject, Injectable } from "@angular/core";
import { StorageService } from "./storage.service";
interface Session {
    access_token: string;
}
@Injectable({
    providedIn: 'root',
})
export class AuthStateService {
    private readonly _storageService = inject(StorageService);
    //salir
    signOut() {
        this._storageService.remove('session');
    }
    //entrar
    getSession(): Session | null {  // es un metodo que va a devolver Session o null
        let currentSession: Session | null = null;  
        //console.log("estamos aqui");
        
        const maybeSession = this._storageService.get<Session>('session');
       // console.log("verificaremos si es valido el tockens",maybeSession);
        
        if (maybeSession !== null) {
            
            if (this._isValidSession(maybeSession)) {
                currentSession = maybeSession;
            }
            else{
                this.signOut();
                //verificar si llega session pero con un codigo raro en json
            }
        }
        else{
            this.signOut();
        }
        
        return currentSession;
    }
    private _isValidSession(maybeSession: unknown): maybeSession is Session {
        return (
            typeof maybeSession === 'object' &&
            maybeSession !== null &&
            'access_token' in maybeSession &&
            typeof maybeSession.access_token === 'string' &&
            maybeSession.access_token.length > 0
        );
    }
    //guardar  -rol 
   
}
