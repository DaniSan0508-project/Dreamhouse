import { LightningElement, wire } from "lwc";
import getHouses from "@salesforce/apex/HouseService.getRecords";

export default class HousingMap extends LightningElement {
    mapMarkers;
    error;

    @wire(getHouses)
    wiredHouses({ error, data }) {
        if (data) {
            // Transforma cada casa no formato que o lightning-map entende
            this.mapMarkers = data.map((element) => {
                return {
                    location: {
                        Street: element.Address__c,
                        City: element.City__c,
                        State: element.State__c
                    },
                    title: element.Name
                };
            });
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.mapMarkers = undefined;
        }
    }
}