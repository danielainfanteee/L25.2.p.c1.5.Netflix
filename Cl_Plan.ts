export default class Cl_Plan {

    private _cedula: string;
    private _tipoPlan: string;
    private _precioPlan: number;

    constructor(cedula: string, tipoPlan: string, precioPlan: number) {
        this._cedula = cedula;
        this._tipoPlan = tipoPlan;
        this._precioPlan = precioPlan;
    }

    set cedula (cedula: string) {
        this._cedula = cedula;
    }

    get cedula () {
        return this._cedula;
    }

    set tipoPlan (tipoPlan: string) {
        this._tipoPlan = tipoPlan;
    }

    get tipoPlan () {
        return this._tipoPlan;
    }

    set precioPlan (precioPlan: number) {
        this._precioPlan = precioPlan;
    }

    get precioPlan () {
        return this._precioPlan;
    }

    precioTotal(): number {
        if (this._tipoPlan === "A"){
            return (this._precioPlan * 0.1) + this._precioPlan;
        } else if (this._tipoPlan === "B") {
            return (this._precioPlan * 0.1) + this._precioPlan;
        } else {
            return this._precioPlan;
        }
    }
}