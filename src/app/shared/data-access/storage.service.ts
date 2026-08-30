import {  Injectable } from "@angular/core";

@Injectable({
    providedIn:'root',
})
export class StorageService{
    private readonly _storage= localStorage;
    //console.log("estaos en shared data-access");
    get<T>(key: string): T | null {
        const value=this._storage.getItem(key);
       // console.log("valor en storage service SHARED/dataAcces-(local Storage):",value);
        if(!value) return null
        
        try {
            return JSON.parse(value) as T;
        } catch {
            this._storage.removeItem(key);
            return null;
        }
    }
    set<T>(key:string, value:T):void{
        this._storage.setItem(key, JSON.stringify(value));
    }
    remove(key:string):void{
        this._storage.removeItem(key);
    }
}
