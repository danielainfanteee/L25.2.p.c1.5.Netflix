export default class Cl_Plan {
    constructor(cedula, tipoPlan, precioPlan) {
        this._cedula = cedula;
        this._tipoPlan = tipoPlan;
        this._precioPlan = precioPlan;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set tipoPlan(tipoPlan) {
        this._tipoPlan = tipoPlan;
    }
    get tipoPlan() {
        return this._tipoPlan;
    }
    set precioPlan(precioPlan) {
        this._precioPlan = precioPlan;
    }
    get precioPlan() {
        return this._precioPlan;
    }
    precioTotal() {
        if (this._tipoPlan === "A") {
            return (this._precioPlan * 0.1) + this._precioPlan;
        }
        else if (this._tipoPlan === "B") {
            return (this._precioPlan * 0.1) + this._precioPlan;
        }
        else {
            return this._precioPlan;
        }
    }
}
