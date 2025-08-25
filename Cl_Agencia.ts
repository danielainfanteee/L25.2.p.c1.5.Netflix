import Cl_Plan from "./Cl_Plan";

export default class Cl_Agencia {
    private cntSuscriptores: number;
    private cntPlanA: number;
    private cntPlanB: number;
    private cntPlanC: number;

    constructor() {
        this.cntSuscriptores = 0;
        this.cntPlanA = 0;
        this.cntPlanB = 0;
        this.cntPlanC = 0;
    }

    procesarPlan(plan: Cl_Plan): void {

        this.cntSuscriptores++;

        if (plan.tipoPlan === "A") {
            this.cntPlanA++;
        } else if (plan.tipoPlan === "B") {
            this.cntPlanB++;
    } else {
        this.cntPlanC++;
    }
}

porcentajeNoPagoConexion(): number {
    return (this.cntPlanC / this.cntSuscriptores) * 100;
}

planFavorito(): string {
    if (this.cntPlanA > this.cntPlanB && this.cntPlanA > this.cntPlanC) {
        return "El favorito es el Plan A";
    } else if (this.cntPlanB > this.cntPlanA && this.cntPlanB > this.cntPlanC) {
        return "El favorito es el Plan B"; 
    } else if (this.cntPlanC > this.cntPlanA && this.cntPlanC > this.cntPlanB) {
        return "El favorito es el Plan C"; 
    } else if (this.cntPlanA === this.cntPlanB && this.cntPlanA > this.cntPlanC){
        return "El plan A y el plan B son igual de favoritos";
    } else if (this.cntPlanA === this.cntPlanC && this.cntPlanA > this.cntPlanB){
        return "El plan A y el plan C son igual de favoritos";
    } else if (this.cntPlanB === this.cntPlanC && this.cntPlanB > this.cntPlanA){
        return "El plan B y el plan C son igual de favoritos";
    } else {
        return "Iguales de favoritos: Plan A, Plan B y Plan C";
    }
}

}

